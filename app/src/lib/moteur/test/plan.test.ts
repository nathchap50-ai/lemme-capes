import { describe, expect, it } from 'vitest';
import { ajouterJours, ecartJours } from '$lib/outils/dates';
import type { EtatMemoire, Jour, Plan, SeancePrevue } from '$lib/types';
import { calculerPlan, dernierJourPlanifie, minutesDuJour, seanceDuJour } from '..';
import { baseRealiste, entree, P3, P5, suivreLePlan, tentative } from './fixtures';

const base = baseRealiste();
const DEBUT = '2026-12-07';

const triees = (p: Plan): SeancePrevue[] => Object.values(p.seances).sort((a, b) => a.jour.localeCompare(b.jour));
const memoireDue = (jour: Jour): Record<string, EtatMemoire> =>
  Object.fromEntries(
    [...base.activites.values()]
      .filter((a) => a.type === 'flashcard')
      .map((a) => [a.id, { id: a.id, echeance: jour, stabilite: 2, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: ajouterJours(jour, -3) }])
  );

describe('macro : phases et étapes', () => {
  const plan = calculerPlan(entree(base));
  const seances = triees(plan);

  it('découpe la période en trois phases contiguës, ~45 / 30 / 25 %, avec une marge avant les écrits', () => {
    expect(plan.phases.map((p) => p.id)).toEqual(['decouvrir', 'croiser', 'sujets']);
    expect(plan.phases[0].debut).toBe(DEBUT);
    const fin = plan.phases[2].fin;
    expect(fin <= dernierJourPlanifie({ dateEcrits: '2027-03-16' })).toBe(true);
    expect(ecartJours(fin, dernierJourPlanifie({ dateEcrits: '2027-03-16' }))).toBeLessThanOrEqual(2);
    expect(ecartJours(fin, '2027-03-16')).toBeGreaterThanOrEqual(2);
    const compte = (id: string) => seances.filter((s) => s.phase === id).length;
    const n = seances.length;
    expect(Math.abs(compte('decouvrir') / n - 0.45)).toBeLessThan(0.05);
    expect(Math.abs(compte('croiser') / n - 0.3)).toBeLessThan(0.05);
    expect(Math.abs(compte('sujets') / n - 0.25)).toBeLessThan(0.05);
    for (let i = 1; i < plan.phases.length; i++) expect(plan.phases[i].debut > plan.phases[i - 1].fin).toBe(true);
  });

  it('respecte jours travaillés et fériés', () => {
    expect(plan.seances['2026-12-12']).toBeUndefined();
    expect(plan.seances['2026-12-25']).toBeUndefined();
    expect(plan.seances['2027-01-01']).toBeUndefined();
  });

  it('suit l’ordre du parcours et introduit chaque notion une fois, dans l’ordre des prérequis', () => {
    expect(plan.etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'didactique']);
    const introduites = seances.filter((s) => s.type === 'nouveaute').flatMap((s) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])]);
    expect(introduites.slice(0, 4)).toEqual(['derivabilite', 'extremum', 'rolle', 'convexite']);
    expect(new Set(introduites).size).toBe(introduites.length);
    expect(introduites).toHaveLength(10);
  });

  it('termine chaque étape par un bilan, sans chevauchement', () => {
    for (const et of plan.etapes) {
      expect(et.seances.at(-1)?.type).toBe('bilan');
      expect(et.seances.filter((p) => p.type === 'bilan')).toHaveLength(1);
    }
    for (let i = 1; i < plan.etapes.length; i++) expect(plan.etapes[i].debut > plan.etapes[i - 1].fin).toBe(true);
    expect(plan.etapes[0].statut).toBe('en-cours');
    expect(plan.etapes[1].statut).toBe('a-venir');
    expect(plan.etapes[0].seances[0]).toMatchObject({ type: 'nouveaute', statut: 'aujourdhui' });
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
    expect(revisees.size).toBeGreaterThanOrEqual(3);
  });

  it('donne plus de temps aux domaines pondérés et aux faiblesses mesurées', () => {
    const parNotion = (p: Plan, etape: string) => {
      const et = p.etapes.find((e) => e.id === etape)!;
      return et.seances.length / et.notions.length;
    };
    expect(parNotion(plan, 'derivation')).toBeGreaterThan(parNotion(plan, 'geometrie'));
    // Des échecs en géométrie (diagnostic avant le début) allongent son étape.
    const diagnostic = ['produit-scalaire-calcul', 'produit-scalaire-vf', 'orthogonalite-calcul'].map((a) =>
      tentative({ activiteId: a, jour: '2026-12-04', contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base)
    );
    const faible = calculerPlan(entree(base, { tentatives: diagnostic }));
    expect(faible.etapes.find((e) => e.id === 'geometrie')!.seances.length).toBeGreaterThan(plan.etapes.find((e) => e.id === 'geometrie')!.seances.length);
  });
});

describe('Croiser et Sujets', () => {
  const plan = calculerPlan(entree(base));
  const seances = triees(plan);
  const croiser = seances.filter((s) => s.phase === 'croiser');
  const sujets = seances.filter((s) => s.phase === 'sujets');
  const types = (s: SeancePrevue) => s.etapes.flatMap((x) => x.activites).map((id) => base.activites.get(id)?.type);

  it('mêle les chapitres et évite deux jours de suite le même domaine', () => {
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

  it('en Sujets, propose des annales et fait revenir chaque notion au moins une fois', () => {
    expect(sujets.filter((s) => types(s).includes('annale-question')).length).toBeGreaterThanOrEqual(3);
    const revues = new Set(sujets.map((s) => s.notionPrincipale));
    for (const et of plan.etapes) for (const n of et.notions) expect(revues.has(n)).toBe(true);
    expect(sujets[0].raison).toMatch(/^Phase Sujets/);
  });

  it('choisit d’abord les notions les plus faibles', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2027-01-25');
    const echecs = ['bayes-calcul', 'bayes-vf', 'bayes-qcm'].map((a) => tentative({ activiteId: a, jour: '2027-01-24', contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base));
    const p = calculerPlan(entree(base, { aujourdhui: '2027-01-25', tentatives: [...tentatives, ...echecs] }));
    const prochaines = triees(p).filter((s) => s.jour >= '2027-01-25' && s.phase !== 'decouvrir').slice(0, 3);
    expect(prochaines.map((s) => s.notionPrincipale)).toContain('bayes');
  });
});

describe('micro : la séance du jour', () => {
  it('a une seule notion principale, une raison, et remplit le budget sans le dépasser', () => {
    const plan = calculerPlan(entree(base));
    for (const s of triees(plan)) {
      expect(base.notions.has(s.notionPrincipale)).toBe(true);
      expect(s.raison.length).toBeGreaterThan(10);
      expect(s.raison).not.toMatch(/!/);
      expect(s.etapes.length).toBeGreaterThanOrEqual(1);
      expect(s.etapes.length).toBeLessThanOrEqual(4);
      expect(s.minutes).toBeLessThanOrEqual(minutesDuJour(entree(base).reglages, s.jour));
      expect(s.minutes).toBe(s.etapes.reduce((t, x) => t + x.minutes, 0));
    }
    const remplies = triees(plan).filter((s) => s.minutes >= 35);
    expect(remplies.length / triees(plan).length).toBeGreaterThan(0.8);
  });

  it('plafonne les révisions à ~40 % : cartes une à une, notions par un exercice', () => {
    const memoire = {
      ...memoireDue(DEBUT),
      'notion:derivabilite': { id: 'notion:derivabilite', echeance: DEBUT, stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-01' }
    };
    const s = seanceDuJour(calculerPlan(entree(base, { memoire })), DEBUT)!;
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
    // Les cartes non vues aujourd'hui reviennent les jours suivants.
    const demain = seanceDuJour(calculerPlan(entree(base, { memoire })), '2026-12-08')!;
    expect(demain.etapes.find((x) => x.type === 'rappel')?.activites.some((id) => !rappel.activites.includes(id))).toBe(true);
  });

  it('révise une notion à échéance par un de ses exercices', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const memoire = { 'notion:derivabilite': { id: 'notion:derivabilite', echeance: '2026-12-14', stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-07' } };
    const s = seanceDuJour(calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives, memoire })), '2026-12-14')!;
    const ids = s.etapes.flatMap((x) => x.activites);
    if (s.notionPrincipale !== 'derivabilite') expect(ids.some((id) => base.activites.get(id)?.notions.includes('derivabilite') && base.activites.get(id)?.type !== 'flashcard')).toBe(true);
  });

  it('place les erreurs dont la date est venue, avec une raison datée', () => {
    const erreurs = [
      { id: 'e1', creeLe: '2026-11-30', activiteId: 'extremum-vf', tentativeId: 't0', notions: ['extremum'], confusions: [], explication: 'x', explicationOrigine: 'lemme' as const, aRetenter: 'extremum-calcul', retenterLe: '2026-12-08', tentatives: [], statut: 'active' as const },
      { id: 'e2', creeLe: '2026-11-30', activiteId: 'bayes-vf', tentativeId: 't0', notions: ['bayes'], confusions: [], explication: 'x', explicationOrigine: 'lemme' as const, aRetenter: 'bayes-calcul', retenterLe: '2026-12-20', tentatives: [], statut: 'active' as const }
    ];
    const plan = calculerPlan(entree(base, { erreurs }));
    const reprise = (j: Jour) => plan.seances[j]?.etapes.find((x) => x.type === 'reprise');
    expect(reprise(DEBUT)).toBeUndefined();
    expect(reprise('2026-12-08')?.activites).toEqual(['extremum-calcul']);
    // Une seule fois : une fois retentée, elle ne revient pas chaque jour.
    expect(reprise('2026-12-09')).toBeUndefined();
    const revision = triees(plan).find((s) => s.type === 'revision' && s.etapes.some((x) => x.type === 'reprise'));
    if (revision) expect(revision.raison).toMatch(/Erreur du 30 nov\./);
  });

  it('ajoute une activité de rédaction ou d’oral chaque semaine', () => {
    const plan = calculerPlan(entree(base));
    const semaines = new Map<string, boolean>();
    for (const s of triees(plan)) {
      const lundi = ajouterJours(s.jour, -((new Date(`${s.jour}T12:00:00Z`).getUTCDay() + 6) % 7));
      const geste = s.etapes.flatMap((x) => x.activites).some((id) => ['rediger-preuve', 'expliquer-oral'].includes(base.activites.get(id)?.geste ?? ''));
      semaines.set(lundi, (semaines.get(lundi) ?? false) || geste);
    }
    const sans = [...semaines].filter(([, g]) => !g);
    expect(sans.length).toBeLessThanOrEqual(1);
  });

  it('reste stable tant que le candidat suit le plan', () => {
    const plan = calculerPlan(entree(base));
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const ensuite = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives }));
    for (const j of ['2026-12-07', '2026-12-08', '2026-12-11']) {
      expect(ensuite.seances[j].statut).toBe('faite');
      expect(ensuite.seances[j].notionPrincipale).toBe(plan.seances[j].notionPrincipale);
    }
    const futurs = triees(plan).filter((s) => s.jour >= '2026-12-14' && s.phase === 'decouvrir').slice(0, 8);
    for (const s of futurs) {
      expect(ensuite.seances[s.jour].type).toBe(s.type);
      // Le bilan vise la notion la plus fragile : elle peut changer avec les résultats.
      if (s.type !== 'bilan') expect(ensuite.seances[s.jour].notionPrincipale).toBe(s.notionPrincipale);
    }
    expect(ensuite.phases).toEqual(plan.phases);
  });

  it('garde la séance du jour une fois faite (même notion, statut faite)', () => {
    const avant = seanceDuJour(calculerPlan(entree(base)), DEBUT)!;
    const tentatives = avant.etapes.flatMap((x) => x.activites).filter((id) => base.activites.has(id)).map((id) => tentative({ activiteId: id, jour: DEBUT, resultat: 'echoue' }, base));
    const apres = seanceDuJour(calculerPlan(entree(base, { tentatives })), DEBUT)!;
    expect(apres.statut).toBe('faite');
    expect(apres.notionPrincipale).toBe(avant.notionPrincipale);
    expect(apres.etapes.map((x) => x.activites)).toEqual(avant.etapes.map((x) => x.activites));
  });

  it('une séance mise en pause n’est pas faite quand le lecteur fournit son statut', () => {
    const avant = seanceDuJour(calculerPlan(entree(base)), DEBUT)!;
    const id = avant.etapes.flatMap((x) => x.activites).find((a) => base.activites.has(a))!;
    const tentatives = [tentative({ activiteId: id, jour: DEBUT }, base)];
    expect(seanceDuJour(calculerPlan(entree(base, { tentatives })), DEBUT)!.statut).toBe('faite');
    const enPause = calculerPlan(entree(base, { tentatives, statutsSeances: { [avant.id]: 'en-cours' } }));
    expect(seanceDuJour(enPause, DEBUT)!.statut).not.toBe('faite');
    expect(seanceDuJour(enPause, DEBUT)!.notionPrincipale).toBe(avant.notionPrincipale);
    // Le lendemain, une séance commencée mais jamais terminée compte comme manquée.
    const lendemain = calculerPlan(entree(base, { aujourdhui: ajouterJours(DEBUT, 1), tentatives, statutsSeances: { [avant.id]: 'en-cours' } }));
    expect(lendemain.seances[DEBUT].statut).toBe('sautee');
    const terminee = calculerPlan(entree(base, { tentatives, statutsSeances: { [avant.id]: 'terminee' } }));
    expect(seanceDuJour(terminee, DEBUT)!.statut).toBe('faite');
  });

  describe('travail hors séance du jour (diagnostic, entraînement libre)', () => {
    const libre = (activiteId: string, m: Partial<Parameters<typeof tentative>[0]> = {}) =>
      tentative({ activiteId, jour: DEBUT, contexte: 'libre', seanceId: undefined, ...m }, base);
    const avant = seanceDuJour(calculerPlan(entree(base)), DEBUT)!;
    const principale = avant.notionPrincipale;
    const notionsDuJour = (s: SeancePrevue) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])];

    it('compte tout de suite, avant la séance : une notion réussie n’est plus présentée comme nouvelle', () => {
      const p = calculerPlan(entree(base, { tentatives: [libre(`${principale}-qcm`)] }));
      const s = seanceDuJour(p, DEBUT)!;
      expect(s.statut).not.toBe('faite');
      expect(notionsDuJour(s)).not.toContain(principale);
      const nouvelles = Object.values(p.seances).filter((x) => x.type === 'nouveaute').flatMap(notionsDuJour);
      expect(nouvelles).not.toContain(principale);
    });

    it('un échec hors séance ne vaut pas introduction', () => {
      const p = calculerPlan(entree(base, { tentatives: [libre(`${principale}-qcm`, { resultat: 'echoue' })] }));
      expect(seanceDuJour(p, DEBUT)!.notionPrincipale).toBe(principale);
    });

    it('ne change pas la séance du jour une fois commencée, et compte dès le lendemain', () => {
      const premiere = avant.etapes.flatMap((x) => x.activites).find((a) => base.activites.has(a))!;
      const commencee = [tentative({ activiteId: premiere, jour: DEBUT, seanceId: avant.id }, base)];
      const statutsSeances = { [avant.id]: 'en-cours' as const };
      const reference = seanceDuJour(calculerPlan(entree(base, { tentatives: commencee, statutsSeances })), DEBUT)!;
      const apresLibre = seanceDuJour(calculerPlan(entree(base, { tentatives: [...commencee, libre(`${principale}-qcm`)], statutsSeances })), DEBUT)!;
      expect(apresLibre.notionPrincipale).toBe(reference.notionPrincipale);
      expect(apresLibre.etapes).toEqual(reference.etapes);
      // Même sans statut du lecteur : une tentative rattachée suffit à figer la séance (elle est alors faite).
      const sansStatut = calculerPlan(entree(base, { tentatives: [...commencee, libre(`${principale}-qcm`)] }));
      expect(seanceDuJour(sansStatut, DEBUT)!.notionPrincipale).toBe(avant.notionPrincipale);
    });

    it('un jour sans séance prévue, le travail du jour compte pour la suite', () => {
      const samedi = '2026-12-12';
      const p = calculerPlan(entree(base, { aujourdhui: samedi, tentatives: [libre(`${principale}-qcm`, { jour: samedi })] }));
      const nouvelles = Object.values(p.seances).filter((x) => x.jour > samedi && x.type === 'nouveaute').flatMap(notionsDuJour);
      expect(nouvelles).not.toContain(principale);
    });
  });
});

describe('réorganisation', () => {
  it('remet une séance manquée dans la file, révisions d’abord, sans dépasser 1,3 × le budget', () => {
    const plan = calculerPlan(entree(base));
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-08');
    const notions = Object.fromEntries(
      [...base.notions.keys()].map((n) => [`notion:${n}`, { id: `notion:${n}`, echeance: '2026-12-08', stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-01' }])
    );
    const memoire = { ...memoireDue('2026-12-08'), ...notions };
    const p = calculerPlan(entree(base, { aujourdhui: '2026-12-09', tentatives, memoire }));
    expect(p.seances['2026-12-08'].statut).toBe('sautee');
    expect(p.etapes[0].seances.find((x) => x.jour === '2026-12-08')?.statut).toBe('manquee');
    const s = p.seances['2026-12-09'];
    expect(s.notionPrincipale).toBe(plan.seances['2026-12-08'].notionPrincipale);
    expect(s.minutes).toBeLessThanOrEqual(Math.round(45 * 1.3));
    expect(s.budget!).toBeGreaterThan(45);
    expect(s.etapes[0].type).toBe('rappel');
    expect(s.raison).toMatch(/non faite : ses révisions passent en premier/);
  });

  it('après une absence (semaine manquée) : reprise courte puis 60 %, 80 %, 100 %', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-12');
    const e = entree(base, { aujourdhui: '2026-12-21', tentatives });
    const p = calculerPlan(e);
    const s = p.seances['2026-12-21'];
    expect(s.type).toBe('reprise');
    expect(s.raison).toMatch(/^Retour après 9 jours/);
    expect(s.budget).toBe(25);
    expect(s.etapes.some((x) => x.type === 'nouveaute')).toBe(false);
    expect(p.seances['2026-12-22'].budget).toBe(25);
    expect(p.seances['2026-12-23'].budget).toBe(35);
    expect(p.seances['2026-12-24'].budget).toBe(45);
    expect(p.seances['2026-12-22'].raison).toMatch(/^Reprise progressive : 60 %/);
    expect(p.retour).toMatchObject({ jourReprise: '2026-12-21', absenceJours: 9 });
    // Les jours manqués apparaissent une seule fois sur le chemin.
    const manquees = p.etapes[0].seances.filter((x) => x.statut === 'manquee');
    expect(manquees.length).toBeLessThanOrEqual(2);
    // Le lendemain de la reprise faite, la montée continue.
    const faite = [...tentatives, tentative({ activiteId: 'derivabilite-c1', jour: '2026-12-21' })];
    const lendemain = calculerPlan(entree(base, { aujourdhui: '2026-12-22', tentatives: faite.map((t) => (t.activiteId === 'derivabilite-c1' ? { ...t, activiteId: 'derivabilite--c1' } : t)) }));
    expect(lendemain.seances['2026-12-21'].type).toBe('reprise');
    expect(lendemain.seances['2026-12-22'].budget).toBe(25);
  });

  it('dit quelles notions survoler quand le temps ne suffit plus', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2027-02-22', reglages: { dateDebut: '2027-02-22', minutesParJour: 20 } }));
    expect(p.survol?.notions.length).toBeGreaterThan(0);
    expect(p.survol!.message).toMatch(/survol/);
    for (const n of p.survol!.notions) expect(triees(p).some((s) => s.type === 'nouveaute' && s.notionPrincipale === n)).toBe(false);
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
    const seance = (n: number) => calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives: [...avantEchecs, ...echecs(n)] })).seances['2026-12-14'];

    it('propose une autre explication', () => {
      const s = seance(2);
      expect(s.etapes.find((x) => x.remediation)).toMatchObject({ remediation: 'autre-explication', notion: 'extremum' });
      expect(s.raison).toMatch(/Deux échecs/);
    });
    it('puis un exemple plus simple', () => {
      expect(seance(3).etapes.find((x) => x.remediation)).toMatchObject({ remediation: 'exemple-simple', notion: 'extremum' });
    });
    it('puis le prérequis le plus faible', () => {
      const s = seance(4);
      expect(s.notionPrincipale).toBe('derivabilite');
      expect(s.raison).toBe("Prérequis de la notion qui t'a posé problème le 11 déc.");
    });
    it('seulement pour la séance qui suit', () => {
      const ts = [...avantEchecs, ...echecs(2), tentative({ activiteId: 'convexite-qcm', jour: '2026-12-14' }, base)];
      const p = calculerPlan(entree(base, { aujourdhui: '2026-12-15', tentatives: ts }));
      expect(p.seances['2026-12-15'].etapes.some((x) => x.remediation)).toBe(false);
    });
  });

  it('garde l’historique et recalcule l’avenir quand le profil change', () => {
    const tentatives = suivreLePlan(calculerPlan, entree(base), '2026-12-14');
    const p5 = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives }));
    const p3 = calculerPlan(entree(base, { aujourdhui: '2026-12-14', tentatives, reglages: { concours: P3 } }));
    expect(p3.etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'series']);
    for (const j of ['2026-12-07', '2026-12-08']) expect(p3.seances[j]).toMatchObject({ statut: 'faite', notionPrincipale: p5.seances[j].notionPrincipale });
    const introduitesAvant = new Set(tentatives.flatMap((t) => t.notions));
    const futures = triees(p3).filter((s) => s.jour >= '2026-12-14' && s.type === 'nouveaute');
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
    expect(apres.seances).toEqual({});
    expect(apres.dateCible).toBe('2027-03-16');
    expect(calculerPlan(entree(base, { reglages: { joursTravailles: [] } })).seances).toEqual({});
    const sansParcours = baseRealiste();
    sansParcours.parcours.clear();
    expect(calculerPlan(entree(sansParcours))).toMatchObject({ phases: [], etapes: [], seances: {} });
    expect(calculerPlan(entree(base, { reglages: { concours: 'inconnu' } })).seances).toEqual({});
  });

  it('aujourd’hui après les écrits : le passé reste lisible, rien n’est prévu', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2027-03-20' }));
    expect(Object.values(p.seances).every((s) => s.statut === 'sautee')).toBe(true);
    expect(p.retour).toBeUndefined();
  });

  it('départ plus tard que prévu : les jours avant le début ne sont pas planifiés', () => {
    const p = calculerPlan(entree(base, { aujourdhui: '2026-12-07', reglages: { dateDebut: '2027-01-04' } }));
    expect(triees(p)[0].jour).toBe('2027-01-04');
    expect(p.phases[0].debut).toBe('2027-01-04');
  });

  it('applique le temps du week-end et les semaines allégées', () => {
    const p = calculerPlan(entree(base, { reglages: { joursTravailles: [0, 1, 2, 3, 4, 5], minutesWeekend: 90, semainesAllegees: { '2026-12-14': 0.4 } } }));
    expect(p.seances['2026-12-12'].budget).toBe(90);
    expect(p.seances['2026-12-12'].minutes).toBeLessThanOrEqual(90);
    const semaine = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19'].filter((j) => p.seances[j]);
    expect(semaine.length).toBeLessThanOrEqual(3);
  });

  it('notions sans activité : la séance relit la fiche', () => {
    const nue = baseRealiste({ activites: false });
    const p = calculerPlan(entree(nue));
    for (const s of triees(p)) expect(s.minutes).toBeGreaterThan(0);
  });

  it('accepte le profil par défaut de l’app sans plan quand il est absent de la base', () => {
    expect(() => calculerPlan(entree(base, { reglages: { concours: P5 } }))).not.toThrow();
  });
});
