import { describe, expect, it } from 'vitest';
import { ajouterJours } from '$lib/outils/dates';
import type { EtatMemoire, Jour, Plan, SeancePrevue } from '$lib/types';
import { calculerPlan, dernierJourPlanifie, minutesDuJour, seanceSuivante } from '..';
import { TYPES_EXERCICES } from '../seance';
import { baseRealiste, entree, P3, P5, suivreLePlan, tentative } from './fixtures';

const base = baseRealiste();
const DEBUT = '2026-12-07';

const suite = (p: Plan): SeancePrevue[] => p.suite ?? [];
const aVenir = (p: Plan): SeancePrevue[] => suite(p).filter((s) => s.statut !== 'faite');
const memoireDue = (jour: Jour): Record<string, EtatMemoire> =>
  Object.fromEntries(
    [...base.activites.values()]
      .filter((a) => a.type === 'flashcard')
      .map((a) => [a.id, { id: a.id, echeance: jour, stabilite: 2, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: ajouterJours(jour, -3) }])
  );
/** Tentatives réussies (ou non) sur les exercices d'une séance (cartes à part), rattachées à elle. */
const faire = (s: SeancePrevue, jour: Jour, heure = 10, resultat: 'reussi' | 'echoue' = 'reussi') =>
  s.etapes
    .flatMap((x) => x.activites)
    .filter((id) => base.activites.has(id) && base.activites.get(id)!.type !== 'flashcard')
    .map((id, i) => tentative({ activiteId: id, jour, seanceId: s.id, resultat, instant: `${jour}T${String(heure).padStart(2, '0')}:${String(i).padStart(2, '0')}:00Z` }, base));

describe('macro : une suite de séances numérotées', () => {
  const plan = calculerPlan(entree(base));
  const seances = suite(plan);

  it('numérote les séances du chemin, sans date imposée, la première disponible aujourd’hui', () => {
    expect(plan.chemin).toBe('general');
    expect(seances.map((s) => s.numero)).toEqual(seances.map((_, i) => i + 1));
    expect(seances.map((s) => s.id)).toEqual(seances.map((_, i) => `seance-general-${i + 1}`));
    expect(plan.prochaine).toBe(seances[0]);
    expect(plan.prochaine).toMatchObject({ numero: 1, jour: DEBUT, statut: 'prevue', chemin: 'general' });
  });

  it('découpe le chemin en trois phases contiguës, ~45 / 30 / 25 %, finies avant les écrits', () => {
    expect(plan.phases.map((p) => p.id)).toEqual(['decouvrir', 'croiser', 'sujets']);
    expect(plan.phases[0].debut).toBe(DEBUT);
    expect(plan.phases[2].fin <= dernierJourPlanifie({ dateEcrits: '2027-03-16' })).toBe(true);
    const compte = (id: string) => seances.filter((s) => s.phase === id).length;
    const n = seances.length;
    expect(Math.abs(compte('decouvrir') / n - 0.45)).toBeLessThan(0.05);
    expect(Math.abs(compte('croiser') / n - 0.3)).toBeLessThan(0.05);
    expect(Math.abs(compte('sujets') / n - 0.25)).toBeLessThan(0.05);
    // Les phases se suivent dans la suite des séances.
    const ordre = seances.map((s) => ['decouvrir', 'croiser', 'sujets'].indexOf(s.phase ?? ''));
    for (let i = 1; i < ordre.length; i++) expect(ordre[i]).toBeGreaterThanOrEqual(ordre[i - 1]);
  });

  it('place les repères sur les jours travaillés, hors fériés', () => {
    const jours = new Set(seances.map((s) => s.jour));
    for (const j of ['2026-12-12', '2026-12-25', '2027-01-01']) expect(jours.has(j)).toBe(false);
    expect(plan.seances['2026-12-12']).toBeUndefined();
  });

  it('suit l’ordre du parcours et introduit chaque notion une fois, dans l’ordre des prérequis', () => {
    expect(plan.etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'didactique']);
    const introduites = seances.filter((s) => s.type === 'nouveaute').flatMap((s) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])]);
    expect(introduites.slice(0, 4)).toEqual(['derivabilite', 'extremum', 'rolle', 'convexite']);
    expect(new Set(introduites).size).toBe(introduites.length);
    expect(introduites).toHaveLength(10);
  });

  it('termine chaque étape de plusieurs notions par un bilan, sans chevauchement', () => {
    for (const et of plan.etapes) {
      const bilans = et.seances.filter((p) => p.type === 'bilan');
      if (et.notions.length > 1) {
        expect(et.seances.at(-1)?.type).toBe('bilan');
        expect(bilans).toHaveLength(1);
      } else expect(bilans).toHaveLength(0);
    }
    const numeros = plan.etapes.map((et) => et.seances.map((p) => p.numero!));
    for (let i = 1; i < numeros.length; i++) expect(Math.min(...numeros[i])).toBeGreaterThan(Math.max(...numeros[i - 1]));
    expect(plan.etapes[0].statut).toBe('en-cours');
    expect(plan.etapes[1].statut).toBe('a-venir');
    expect(plan.etapes[0].seances[0]).toMatchObject({ type: 'nouveaute', statut: 'aujourdhui', numero: 1 });
  });

  it('fait tourner les révisions sur les notions déjà introduites de l’étape', () => {
    const derivation = seances.filter((s) => s.phase === 'decouvrir' && s.etapeId === 'derivation');
    const vues = new Set<string>();
    const revisees = new Set<string>();
    for (const s of derivation) {
      if (s.type === 'nouveaute') vues.add(s.notionPrincipale);
      if (s.type === 'revision') {
        expect(vues.has(s.notionPrincipale)).toBe(true);
        revisees.add(s.notionPrincipale);
      }
    }
    expect(revisees.size).toBeGreaterThanOrEqual(2);
  });

  it('donne plus de révisions aux domaines pondérés, et ne retire rien aux faiblesses mesurées', () => {
    const revisions = (p: Plan, etape: string) => p.etapes.find((e) => e.id === etape)!.seances.filter((x) => x.type === 'revision').length;
    expect(revisions(plan, 'derivation')).toBeGreaterThan(revisions(plan, 'geometrie'));
    // Le chemin court de cette base est à son minimum : des échecs en géométrie ne l'écourtent pas.
    const echecs = ['produit-scalaire-calcul', 'produit-scalaire-vf', 'orthogonalite-calcul'].map((a) =>
      tentative({ activiteId: a, jour: '2026-12-04', contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base)
    );
    const faible = calculerPlan(entree(base, { tentatives: echecs }));
    expect(faible.etapes.find((e) => e.id === 'geometrie')!.seances.length).toBeGreaterThanOrEqual(plan.etapes.find((e) => e.id === 'geometrie')!.seances.length);
  });

  it('donne le rythme : prévu, conseillé pour finir avant les écrits, avance ou retard', () => {
    expect(plan.rythme).toMatchObject({ faites: 0, total: seances.length, prevuesParSemaine: 5, attendues: 0, ecart: 0 });
    expect(plan.rythme!.conseilleesParSemaine).toBeGreaterThan(0);
    expect(plan.rythme!.conseilleesParSemaine).toBeLessThanOrEqual(5);
    // Deux jours de travail passés, une séance faite : une séance de retard, rien de « manqué ».
    const tentatives = faire(seances[0], DEBUT);
    const p = calculerPlan(entree(base, { aujourdhui: '2026-12-09', tentatives }));
    expect(p.rythme).toMatchObject({ faites: 1, attendues: 2, ecart: -1 });
    expect(p.prochaine?.numero).toBe(2);
    for (const et of p.etapes) for (const x of et.seances) expect(['faite', 'aujourdhui', 'a-venir']).toContain(x.statut);
  });
});

describe('Croiser et Sujets', () => {
  const plan = calculerPlan(entree(base));
  const seances = suite(plan);
  const croiser = seances.filter((s) => s.phase === 'croiser');
  const sujets = seances.filter((s) => s.phase === 'sujets');
  const types = (s: SeancePrevue) => s.etapes.flatMap((x) => x.activites).map((id) => base.activites.get(id)?.type);

  it('mêle les chapitres et évite deux séances de suite sur le même domaine', () => {
    expect(new Set(croiser.map((s) => s.domaine)).size).toBeGreaterThanOrEqual(3);
    const memeDomaine = croiser.filter((s, i) => i > 0 && s.domaine === croiser[i - 1].domaine).length;
    expect(memeDomaine / croiser.length).toBeLessThan(0.35);
  });

  it('fait place aux questions d’annales, aux démonstrations et aux oraux du profil', () => {
    const tous = croiser.flatMap(types);
    expect(tous).toContain('annale-question');
    expect(tous).toContain('demonstration');
    expect(tous).toContain('oral-lecon');
    expect(tous).not.toContain('oral-exercice'); // propre au bac+3
  });

  it('n’emprunte pas d’activité au programme de l’autre concours', () => {
    const ids = seances.flatMap((s) => s.etapes.flatMap((x) => x.activites));
    expect(ids.filter((id) => base.activites.get(id)?.notions.includes('series'))).toEqual([]);
  });

  it('en Sujets, propose des annales ; Croiser et Sujets font revenir chaque notion', () => {
    expect(sujets.filter((s) => types(s).includes('annale-question')).length).toBeGreaterThanOrEqual(3);
    const revues = new Set([...croiser, ...sujets].map((s) => s.notionPrincipale));
    for (const et of plan.etapes) for (const n of et.notions) expect(revues.has(n), n).toBe(true);
    expect(sujets[0].raison).toMatch(/^Phase Sujets/);
  });

  it('choisit d’abord les notions les plus faibles', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2027-01-18');
    const echecs = ['bayes-calcul', 'bayes-vf', 'bayes-qcm'].map((a, i) =>
      tentative({ activiteId: a, jour: '2027-01-17', instant: `2027-01-17T1${i}:00:00Z`, contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base)
    );
    const p = calculerPlan(entree(base, { aujourdhui: '2027-01-18', tentatives: [...tentatives, ...echecs] }));
    const prochaines = aVenir(p).filter((s) => s.phase !== 'decouvrir').slice(0, 3);
    expect(prochaines.map((s) => s.notionPrincipale)).toContain('bayes');
  });
});

describe('micro : la séance', () => {
  it('a une seule notion principale, une raison, et remplit le budget sans le dépasser', () => {
    const plan = calculerPlan(entree(base));
    for (const s of suite(plan)) {
      expect(base.notions.has(s.notionPrincipale)).toBe(true);
      expect(s.raison.length).toBeGreaterThan(10);
      expect(s.raison).not.toMatch(/!/);
      expect(s.etapes.length).toBeGreaterThanOrEqual(1);
      expect(s.etapes.length).toBeLessThanOrEqual(4);
      expect(s.minutes).toBeLessThanOrEqual(minutesDuJour(entree(base).reglages, s.jour));
      expect(s.minutes).toBe(s.etapes.reduce((t, x) => t + x.minutes, 0));
    }
    const remplies = suite(plan).filter((s) => s.minutes >= 35);
    expect(remplies.length / suite(plan).length).toBeGreaterThan(0.8);
  });

  it('commence une notion jamais abordée au niveau 2 au moins, par un vrai exercice', () => {
    const s = calculerPlan(entree(base)).prochaine!;
    const exos = s.etapes.find((x) => x.type === 'exercice')!.activites.map((id) => base.activites.get(id)!);
    expect(exos[0].difficulte).toBeGreaterThanOrEqual(2);
    expect(TYPES_EXERCICES).toContain(exos[0].type);
  });

  it('plafonne les révisions à ~40 % : cartes une à une, notions par un exercice', () => {
    const memoire = {
      ...memoireDue(DEBUT),
      'notion:derivabilite': { id: 'notion:derivabilite', echeance: DEBUT, stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-01' }
    };
    const plan = calculerPlan(entree(base, { memoire }));
    const s = plan.prochaine!;
    const rappel = s.etapes.find((x) => x.type === 'rappel')!;
    const cartes = rappel.activites.filter((id) => base.activites.get(id)?.type === 'flashcard');
    expect(cartes.length).toBeGreaterThan(5);
    // La notion à échéance est révisée par un de ses exercices, pas par une fiche.
    const ids = s.etapes.flatMap((x) => x.activites);
    expect(ids.some((id) => base.activites.get(id)?.type !== 'flashcard' && base.activites.get(id)?.notions.includes('derivabilite'))).toBe(true);
    expect(ids).not.toContain('notion:derivabilite');
    const revisions = s.etapes.filter((x) => x.type === 'rappel' || x.type === 'revision').reduce((t, x) => t + x.minutes, 0);
    expect(revisions).toBeLessThanOrEqual(Math.round(45 * 0.4));
    expect(s.etapes.find((x) => x.type === 'nouveaute')).toBeDefined();
    // Une carte prévue dans cette séance n'est pas reprévue dans la suivante.
    const ensuite = suite(plan)[1].etapes.find((x) => x.type === 'rappel')?.activites ?? [];
    expect(ensuite.filter((id) => rappel.activites.includes(id))).toEqual([]);
  });

  it('enchaîne plusieurs séances le même jour, sans refaire les mêmes révisions', () => {
    const memoire = memoireDue(DEBUT);
    const p1 = calculerPlan(entree(base, { memoire }));
    const s1 = p1.prochaine!;
    const cartes1 = s1.etapes.find((x) => x.type === 'rappel')!.activites;
    // Séance 1 faite (cartes comprises) ; la mémoire n'a pas encore bougé.
    const tentatives = [
      ...faire(s1, DEBUT, 9),
      ...cartes1.map((id, i) => tentative({ activiteId: id, jour: DEBUT, seanceId: s1.id, instant: `${DEBUT}T08:${String(i).padStart(2, '0')}:00Z`, notions: ['derivabilite'] }, base))
    ];
    const p2 = calculerPlan(entree(base, { memoire, tentatives }));
    expect(p2.suite![0]).toMatchObject({ id: s1.id, statut: 'faite', numero: 1 });
    const s2 = p2.prochaine!;
    expect(s2).toMatchObject({ numero: 2, jour: DEBUT, statut: 'prevue' });
    expect(seanceSuivante(p2, s1.id)?.id).toBe(s2.id);
    const cartes2 = s2.etapes.find((x) => x.type === 'rappel')?.activites ?? [];
    expect(cartes2.filter((id) => cartes1.includes(id))).toEqual([]);
    // La séance 2 continue le chemin (nouvelle notion), elle ne refait pas la première.
    expect(s2.notionPrincipale).not.toBe(s1.notionPrincipale);
    // Une troisième le même jour.
    const p3 = calculerPlan(entree(base, { memoire, tentatives: [...tentatives, ...faire(s2, DEBUT, 11)] }));
    expect(p3.prochaine).toMatchObject({ numero: 3, jour: DEBUT });
    expect(p3.rythme).toMatchObject({ faites: 2, ecart: 2 });
  });

  it('révise une notion à échéance par un de ses exercices', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const memoire = { 'notion:derivabilite': { id: 'notion:derivabilite', echeance: '2026-12-14', stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-07' } };
    const s = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives, memoire })).prochaine!;
    const ids = s.etapes.flatMap((x) => x.activites);
    if (s.notionPrincipale !== 'derivabilite') expect(ids.some((id) => base.activites.get(id)?.notions.includes('derivabilite') && base.activites.get(id)?.type !== 'flashcard')).toBe(true);
  });

  it('place les erreurs dont la date est venue, une seule fois, avec une raison datée', () => {
    const erreurs = [
      { id: 'e1', creeLe: '2026-11-30', activiteId: 'extremum-vf', tentativeId: 't0', notions: ['extremum'], confusions: [], explication: 'x', explicationOrigine: 'lemme' as const, aRetenter: 'extremum-calcul', retenterLe: '2026-12-08', tentatives: [], statut: 'active' as const },
      { id: 'e2', creeLe: '2026-11-30', activiteId: 'bayes-vf', tentativeId: 't0', notions: ['bayes'], confusions: [], explication: 'x', explicationOrigine: 'lemme' as const, aRetenter: 'bayes-calcul', retenterLe: '2026-12-20', tentatives: [], statut: 'active' as const }
    ];
    const plan = calculerPlan(entree(base, { erreurs }));
    const reprises = suite(plan).filter((s) => s.etapes.some((x) => x.type === 'reprise'));
    expect(suite(plan)[0].etapes.some((x) => x.type === 'reprise')).toBe(false);
    expect(reprises[0].jour).toBe('2026-12-08');
    expect(reprises[0].etapes.find((x) => x.type === 'reprise')?.activites).toEqual(['extremum-calcul']);
    expect(reprises.filter((s) => s.etapes.some((x) => x.activites.includes('extremum-calcul') && x.type === 'reprise'))).toHaveLength(1);
    const revision = suite(plan).find((s) => s.type === 'revision' && s.etapes.some((x) => x.type === 'reprise'));
    if (revision) expect(revision.raison).toMatch(/Erreur du 30 nov\./);
  });

  it('ajoute une activité de rédaction ou d’oral chaque semaine', () => {
    const plan = calculerPlan(entree(base));
    const semaines = new Map<string, boolean>();
    for (const s of suite(plan)) {
      const lundi = ajouterJours(s.jour, -((new Date(`${s.jour}T12:00:00Z`).getUTCDay() + 6) % 7));
      const geste = s.etapes.flatMap((x) => x.activites).some((id) => ['rediger-preuve', 'expliquer-oral'].includes(base.activites.get(id)?.geste ?? ''));
      semaines.set(lundi, (semaines.get(lundi) ?? false) || geste);
    }
    expect([...semaines].filter(([, g]) => !g).length).toBeLessThanOrEqual(1);
  });

  it('reste stable tant que la candidate suit le chemin', () => {
    const plan = calculerPlan(entree(base));
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const ensuite = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives }));
    for (let i = 0; i < 5; i++) {
      expect(ensuite.suite![i].statut).toBe('faite');
      expect(ensuite.suite![i].id).toBe(plan.suite![i].id);
      expect(ensuite.suite![i].notionPrincipale).toBe(plan.suite![i].notionPrincipale);
    }
    expect(ensuite.prochaine?.numero).toBe(6);
    for (const s of plan.suite!.slice(5, 13)) {
      const apres = ensuite.suite![s.numero! - 1];
      expect(apres.type).toBe(s.type);
      // Le bilan vise la notion la plus fragile : elle peut changer avec les résultats.
      if (s.type !== 'bilan') expect(apres.notionPrincipale).toBe(s.notionPrincipale);
    }
    expect(ensuite.phases.map((p) => p.id)).toEqual(plan.phases.map((p) => p.id));
  });

  it('garde une séance faite telle quelle (même notion, mêmes activités, statut faite)', () => {
    const avant = calculerPlan(entree(base)).prochaine!;
    const apres = calculerPlan(entree(base, { tentatives: faire(avant, DEBUT, 10, 'echoue') })).suite![0];
    expect(apres.statut).toBe('faite');
    expect(apres.id).toBe(avant.id);
    expect(apres.notionPrincipale).toBe(avant.notionPrincipale);
    expect(apres.etapes.map((x) => x.activites)).toEqual(avant.etapes.map((x) => x.activites));
  });

  it('une séance en pause reste la prochaine, même les jours suivants ; terminée, elle est faite', () => {
    const avant = calculerPlan(entree(base)).prochaine!;
    const tentatives = faire(avant, DEBUT).slice(0, 1);
    expect(calculerPlan(entree(base, { tentatives })).suite![0].statut).toBe('faite');
    const statutsSeances = { [avant.id]: 'en-cours' as const };
    const enPause = calculerPlan(entree(base, { tentatives, statutsSeances }));
    expect(enPause.prochaine).toMatchObject({ id: avant.id, statut: 'en-cours', notionPrincipale: avant.notionPrincipale, numero: 1 });
    // Le lendemain (et après), on la reprend : rien n'est « manqué ».
    const plusTard = calculerPlan(entree(base, { aujourdhui: '2026-12-09', tentatives, statutsSeances }));
    expect(plusTard.prochaine).toMatchObject({ id: avant.id, statut: 'en-cours', numero: 1 });
    const terminee = calculerPlan(entree(base, { tentatives, statutsSeances: { [avant.id]: 'terminee' } }));
    expect(terminee.suite![0].statut).toBe('faite');
    expect(terminee.prochaine?.numero).toBe(2);
  });

  describe('travail hors séance (positionnement, entraînement libre)', () => {
    const libre = (activiteId: string, m: Partial<Parameters<typeof tentative>[0]> = {}) =>
      tentative({ activiteId, jour: DEBUT, contexte: 'libre', seanceId: undefined, ...m }, base);
    const avant = calculerPlan(entree(base)).prochaine!;
    const principale = avant.notionPrincipale;
    const notionsDe = (s: SeancePrevue) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])];

    it('compte tout de suite : une notion réussie n’est plus présentée comme nouvelle', () => {
      const p = calculerPlan(entree(base, { tentatives: [libre(`${principale}-qcm`)] }));
      expect(notionsDe(p.prochaine!)).not.toContain(principale);
      expect(suite(p).filter((x) => x.type === 'nouveaute').flatMap(notionsDe)).not.toContain(principale);
    });

    it('un échec hors séance ne vaut pas introduction', () => {
      const p = calculerPlan(entree(base, { tentatives: [libre(`${principale}-qcm`, { resultat: 'echoue' })] }));
      expect(p.prochaine!.notionPrincipale).toBe(principale);
    });

    it('ne change pas une séance commencée', () => {
      const premiere = avant.etapes.flatMap((x) => x.activites).find((a) => base.activites.has(a))!;
      const commencee = [tentative({ activiteId: premiere, jour: DEBUT, instant: `${DEBUT}T09:00:00Z`, seanceId: avant.id }, base)];
      const statutsSeances = { [avant.id]: 'en-cours' as const };
      const reference = calculerPlan(entree(base, { tentatives: commencee, statutsSeances })).prochaine!;
      const apresLibre = calculerPlan(entree(base, { tentatives: [...commencee, libre(`${principale}-qcm`, { instant: `${DEBUT}T09:30:00Z` })], statutsSeances })).prochaine!;
      expect(apresLibre.id).toBe(avant.id);
      expect(apresLibre.notionPrincipale).toBe(reference.notionPrincipale);
      expect(apresLibre.etapes).toEqual(reference.etapes);
    });

    it('un jour sans séance prévue, le travail du jour compte pour la suite', () => {
      const samedi = '2026-12-12';
      const p = calculerPlan(entree(base, { aujourdhui: samedi, tentatives: [libre(`${principale}-qcm`, { jour: samedi, instant: `${samedi}T10:00:00Z` })] }));
      expect(suite(p).filter((x) => x.type === 'nouveaute').flatMap(notionsDe)).not.toContain(principale);
      // La prochaine séance reste disponible le samedi.
      expect(p.prochaine?.jour).toBe(samedi);
    });
  });
});

describe('réorganisation', () => {
  it('après une absence : reprise courte puis 60 %, 80 %, 100 %, séance après séance', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-12');
    const p = calculerPlan(entree(base, { aujourdhui: '2026-12-21', tentatives }));
    const s = p.prochaine!;
    expect(s.numero).toBe(6);
    expect(s.type).toBe('reprise');
    expect(s.raison).toMatch(/^Retour après 9 jours/);
    expect(s.budget).toBe(25);
    expect(s.etapes.some((x) => x.type === 'nouveaute')).toBe(false);
    const [, a, b, c] = aVenir(p);
    expect([a.budget, b.budget, c.budget]).toEqual([25, 35, 45]);
    expect(a.raison).toMatch(/^Reprise progressive : 60 %/);
    expect(p.retour).toMatchObject({ jourReprise: '2026-12-21', absenceJours: 9 });
    // Reprise faite : la séance suivante continue la montée, le jour même ou le lendemain.
    const faite = [...tentatives, ...faire(s, '2026-12-21')];
    const apres = calculerPlan(entree(base, { aujourdhui: '2026-12-21', tentatives: faite }));
    expect(apres.suite![5]).toMatchObject({ type: 'reprise', statut: 'faite' });
    expect(apres.prochaine).toMatchObject({ numero: 7, budget: 25 });
    expect(calculerPlan(entree(base, { aujourdhui: '2026-12-22', tentatives: faite })).prochaine).toMatchObject({ numero: 7, budget: 25 });
  });

  it('un long week-end n’est pas une absence', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-12');
    expect(calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives })).prochaine?.type).not.toBe('reprise');
  });

  it('dit quelles notions survoler quand le temps ne suffit plus', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2027-02-22', reglages: { dateDebut: '2027-02-22', minutesParJour: 20 } }));
    expect(p.survol?.notions.length).toBeGreaterThan(0);
    expect(p.survol!.message).toMatch(/seulement par un test/);
    for (const n of p.survol!.notions) expect(suite(p).some((s) => s.type === 'nouveaute' && s.notionPrincipale === n)).toBe(false);
    // Les prérequis des autres notions ne partent pas en survol.
    expect(p.survol!.notions).not.toContain('derivabilite');
    expect(p.survol!.notions).not.toContain('proba-cond');
  });

  describe('après deux échecs sur une notion', () => {
    const avantEchecs = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const echecs = (n: number) =>
      ['extremum-vf', 'extremum-calcul', 'extremum-qcm', 'extremum-demo']
        .slice(0, n)
        .map((a, i) => tentative({ activiteId: a, jour: '2026-12-11', instant: `2026-12-11T23:0${i}:00Z`, contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base));
    const prochaine = (n: number) => calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives: [...avantEchecs, ...echecs(n)] })).prochaine!;

    it('propose une autre explication', () => {
      const s = prochaine(2);
      expect(s.etapes.find((x) => x.remediation)).toMatchObject({ remediation: 'autre-explication', notion: 'extremum' });
      expect(s.raison).toMatch(/Deux échecs/);
    });
    it('puis un exemple plus simple', () => {
      expect(prochaine(3).etapes.find((x) => x.remediation)).toMatchObject({ remediation: 'exemple-simple', notion: 'extremum' });
    });
    it('puis le prérequis le plus faible', () => {
      const s = prochaine(4);
      expect(s.notionPrincipale).toBe('derivabilite');
      expect(s.raison).toBe("Prérequis de la notion qui t'a posé problème le 11 déc.");
    });
    it('seulement pour la séance qui suit', () => {
      const p = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives: [...avantEchecs, ...echecs(2)] }));
      const faite = [...avantEchecs, ...echecs(2), ...faire(p.prochaine!, '2026-12-14')];
      const ensuite = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives: faite }));
      expect(ensuite.prochaine!.etapes.some((x) => x.remediation)).toBe(false);
    });
  });

  it('garde l’historique et recalcule l’avenir quand le profil change', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const p5 = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives }));
    const p3 = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives, reglages: { concours: P3 } }));
    expect(p3.etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'series']);
    for (const i of [0, 1]) expect(p3.suite![i]).toMatchObject({ statut: 'faite', notionPrincipale: p5.suite![i].notionPrincipale });
    const introduitesAvant = new Set(tentatives.flatMap((t) => t.notions));
    const futures = aVenir(p3).filter((s) => s.type === 'nouveaute');
    for (const s of futures) expect(introduitesAvant.has(s.notionPrincipale)).toBe(false);
    expect(futures.map((s) => s.notionPrincipale)).toContain('series');
  });
});

describe('profil indécis', () => {
  it('ne planifie que le socle commun et rappelle de choisir avant fin janvier', () => {
    const p = calculerPlan(entree(base, { reglages: { concours: 'indecis' } }));
    const notions = p.etapes.flatMap((e) => e.notions);
    expect(notions).not.toContain('analyse-erreurs');
    expect(notions).not.toContain('series');
    expect(notions).toContain('derivabilite');
    expect(p.rappelChoix).toMatchObject({ avant: '2027-01-31', joursRestants: 55 });
    expect(p.rappelChoix!.message).toMatch(/avant le 31 janvier/);
    const tard = calculerPlan(entree(base, { aujourdhui: '2027-02-03', reglages: { concours: 'indecis' } }));
    expect(tard.rappelChoix!.message).toMatch(/est passée/);
    expect(calculerPlan(entree(base)).rappelChoix).toBeUndefined();
  });
});

describe('cas limites', () => {
  it('date de début après les écrits, aucun jour travaillé, parcours vide : plan vide sans erreur', () => {
    const apres = calculerPlan(entree(base, { aujourdhui: '2027-04-01', reglages: { dateDebut: '2027-04-01' } }));
    expect(apres.suite).toEqual([]);
    expect(apres.dateCible).toBe('2027-03-16');
    expect(calculerPlan(entree(base, { reglages: { joursTravailles: [] } })).suite).toEqual([]);
    const sansParcours = baseRealiste();
    sansParcours.parcours.clear();
    expect(calculerPlan(entree(sansParcours))).toMatchObject({ phases: [], etapes: [], seances: {}, suite: [] });
    expect(calculerPlan(entree(base, { reglages: { concours: 'inconnu' } })).suite).toEqual([]);
  });

  it('après les écrits : le chemin reste ouvert, sans erreur', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2027-03-20' }));
    expect(p.prochaine?.numero).toBe(1);
    expect(p.retour).toBeUndefined();
  });

  it('départ plus tard que prévu : les repères commencent au début déclaré', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2026-12-07', reglages: { dateDebut: '2027-01-04' } }));
    expect(suite(p)[0].jour).toBe('2027-01-04');
    expect(p.phases[0].debut).toBe('2027-01-04');
  });

  it('applique le temps du week-end et les semaines allégées', () => {
    const p = calculerPlan(entree(base, { reglages: { joursTravailles: [0, 1, 2, 3, 4, 5], minutesWeekend: 90, semainesAllegees: { '2026-12-14': 0.4 } } }));
    const samedi = suite(p).find((s) => s.jour === '2026-12-12')!;
    expect(samedi.budget).toBe(90);
    expect(samedi.minutes).toBeLessThanOrEqual(90);
    const semaine = suite(p).filter((s) => s.jour >= '2026-12-14' && s.jour <= '2026-12-19');
    expect(semaine.length).toBeLessThanOrEqual(3);
  });

  it('notions sans activité : la séance relit la fiche', () => {
    const p = calculerPlan(entree(baseRealiste({ activites: false })));
    for (const s of suite(p)) expect(s.minutes).toBeGreaterThan(0);
  });

  it('accepte le profil par défaut de l’app sans plan quand il est absent de la base', () => {
    expect(() => calculerPlan(entree(base, { reglages: { concours: P5 } }))).not.toThrow();
  });
});
