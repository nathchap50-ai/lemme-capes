import { describe, expect, it } from 'vitest';
import type { EtatMemoire, Jour } from '$lib/types';
import { ajusterSeance, alternativesTheme, calculerPlan, suggestionsLibres } from '..';
import { baseRealiste, entree, suivreLePlan, tentative } from './fixtures';

const base = baseRealiste();
const JOUR = '2026-12-14';
const historique = suivreLePlan(calculerPlan, entree(base), JOUR);
const cartesDues = (jour: Jour, notions: string[]): Record<string, EtatMemoire> =>
  Object.fromEntries(
    [...base.activites.values()]
      .filter((a) => a.type === 'flashcard' && notions.includes(a.notions[0]))
      .map((a) => [a.id, { id: a.id, echeance: jour, stabilite: 2, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-08' }])
  );
const e = entree(base, { aujourdhui: JOUR, tentatives: historique, memoire: cartesDues(JOUR, ['derivabilite', 'extremum', 'rolle']) });
const plan = calculerPlan(e);
const seance = plan.prochaine!;
const ids = (s: typeof seance) => s.etapes.flatMap((x) => x.activites);

describe('raccourcir', () => {
  it('garde l’essentiel dans le temps demandé et reporte le reste', () => {
    const courte = ajusterSeance(e, seance, { type: 'raccourcir', minutes: 15 });
    expect(courte.minutes).toBeLessThanOrEqual(15);
    expect(courte.notionPrincipale).toBe(seance.notionPrincipale);
    expect(courte.raison).toBe('Version courte : 15 min. Le reste revient dans les séances suivantes.');
    // Le cœur (premier exercice de la notion) est gardé, les révisions ne dépassent pas 40 %.
    expect(ids(courte).some((id) => base.activites.get(id)?.notions.includes(seance.notionPrincipale) && base.activites.get(id)?.type !== 'flashcard')).toBe(true);
    const rev = courte.etapes.filter((x) => x.type === 'rappel').reduce((s, x) => s + x.minutes, 0);
    expect(rev).toBeLessThanOrEqual(6);
    // Rien ne se perd : gardé + reporté = la séance d'origine.
    const reportes = (courte.reporte ?? []).flatMap((x) => x.activites);
    expect(reportes.length).toBeGreaterThan(0);
    expect(new Set([...ids(courte), ...reportes])).toEqual(new Set(ids(seance)));
  });

  it('garde le test et la fiche d’une nouveauté', () => {
    const premier = calculerPlan(entree(base)).prochaine!;
    const courte = ajusterSeance(entree(base), premier, { type: 'raccourcir', minutes: 10 });
    expect(courte.etapes[0].type).toBe('test');
    expect(courte.etapes.find((x) => x.type === 'nouveaute')).toMatchObject({ activites: ['notion:derivabilite'], siBesoin: true });
    expect(courte.minutes).toBeLessThanOrEqual(10);
  });
});

describe('changer de thème', () => {
  it('recompose la séance autour d’une notion nouvelle', () => {
    const s = ajusterSeance(e, seance, { type: 'changer-theme', notion: 'proba-cond' });
    expect(s).toMatchObject({ notionPrincipale: 'proba-cond', domaine: 'probabilites-statistiques', type: 'nouveaute' });
    expect(s.etapes.some((x) => x.type === 'nouveaute' && x.activites.includes('notion:proba-cond'))).toBe(true);
    expect(s.etapes.some((x) => x.type === 'rappel')).toBe(true);
    // Aucune activité sur une notion pas encore vue (indépendance, Bayes…).
    for (const id of ids(s)) for (const n of base.activites.get(id)?.notions ?? []) expect(['proba-cond', 'derivabilite', 'extremum', 'rolle', 'convexite']).toContain(n);
    expect(s.raison).toMatch(/Thème choisi/);
    expect(s.minutes).toBeLessThanOrEqual(45);
  });

  it('fait une révision quand la notion est déjà vue', () => {
    const s = ajusterSeance(e, seance, { type: 'changer-theme', notion: 'derivabilite' === seance.notionPrincipale ? 'extremum' : 'derivabilite' });
    expect(s.type).toBe('revision');
    expect(s.etapes.some((x) => x.type === 'nouveaute')).toBe(false);
  });

  it('propose deux ou trois alternatives compatibles avec le planning', () => {
    const alt = alternativesTheme(e, plan, seance);
    expect(alt.length).toBeGreaterThanOrEqual(2);
    expect(alt.length).toBeLessThanOrEqual(3);
    expect(new Set(alt.map((a) => a.notion)).size).toBe(alt.length);
    expect(alt.map((a) => a.notion)).not.toContain(seance.notionPrincipale);
    expect(alt[0]).toMatchObject({ notion: 'proba-cond', raison: 'Prochaine notion du parcours : ses prérequis sont vus.' });
    for (const a of alt) expect(a.raison.length).toBeGreaterThan(5);
  });

  it('met en avant une notion fragile', () => {
    const echecs = ['extremum-calcul', 'extremum-vf'].map((a, i) => tentative({ activiteId: a, jour: '2026-12-11', instant: `2026-12-11T23:0${i}:00Z`, contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base));
    const e2 = { ...e, tentatives: [...historique, ...echecs] };
    const alt = alternativesTheme(e2, calculerPlan(e2), { ...seance, notionPrincipale: 'rolle' });
    expect(alt.find((a) => a.notion === 'extremum')?.raison).toBe('Parmi tes notions les moins solides.');
  });
});

describe('alléger la semaine', () => {
  it('raccourcit et fait passer les révisions avant la nouveauté', () => {
    const nouveaute = Object.values(plan.seances).find((s) => s.jour >= JOUR && s.type === 'nouveaute')!;
    const s = ajusterSeance(e, nouveaute, { type: 'alleger-semaine', facteur: 0.5 });
    expect(s.budget).toBe(25);
    expect(s.minutes).toBeLessThanOrEqual(25);
    expect(s.type).toBe('revision');
    expect(s.etapes.some((x) => x.type === 'nouveaute')).toBe(false);
    expect(s.raison).toBe('Semaine allégée : les révisions passent avant les nouveautés.');
  });

  it('garde la nouveauté quand rien n’est encore vu', () => {
    const premier = calculerPlan(entree(base)).prochaine!;
    const s = ajusterSeance(entree(base), premier, { type: 'alleger-semaine', facteur: 0.5 });
    expect(s.type).toBe('nouveaute');
  });
});

describe('un peu plus de temps ?', () => {
  it('propose au plus trois suggestions : cartes en trop, QCM sur un domaine faible, question en suspens', () => {
    const memoire = cartesDues(JOUR, [...base.notions.keys()]);
    const echecs = ['proba-cond-calcul', 'proba-cond-vf'].map((a) => tentative({ activiteId: a, jour: '2026-12-11', contexte: 'libre', seanceId: undefined, resultat: 'echoue' }, base));
    const enSuspens = tentative({ activiteId: 'annale-rolle', jour: '2026-12-11', contexte: 'libre', seanceId: undefined, resultat: 'partiel' }, base);
    const s = suggestionsLibres(entree(base, { aujourdhui: JOUR, tentatives: [...historique, ...echecs, enSuspens], memoire, reglages: { minutesParJour: 15 } }));
    expect(s).toHaveLength(3);
    const cartes = s.find((x) => x.type === 'cartes')!;
    const total = Object.keys(memoire).length;
    expect(cartes.detail).toMatch(/^\d+ cartes arrivées à échéance$/);
    expect(Number(cartes.detail.split(' ')[0])).toBeLessThan(total);
    expect(s.find((x) => x.type === 'qcm')).toMatchObject({ detail: 'Domaine à consolider : Probabilités et statistiques', cible: 'proba-cond-qcm' });
    expect(s.find((x) => x.type === 'suspens')).toMatchObject({ cible: 'annale-rolle' });
  });

  it('une fois la séance faite, toutes les cartes dues sont proposées', () => {
    const memoire = cartesDues(JOUR, ['derivabilite']);
    const faite = [...historique, tentative({ activiteId: 'extremum-qcm', jour: JOUR }, base)];
    const s = suggestionsLibres(entree(base, { aujourdhui: JOUR, tentatives: faite, memoire }));
    expect(s.find((x) => x.type === 'cartes')?.detail).toBe('3 cartes arrivées à échéance');
  });

  it('ne propose rien au tout début', () => {
    expect(suggestionsLibres(entree(base))).toEqual([]);
  });
});
