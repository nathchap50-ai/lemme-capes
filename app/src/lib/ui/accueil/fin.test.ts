import { describe, expect, it } from 'vitest';
import type { EtapePlanifiee, Plan, SeancePrevue, Tentative } from '$lib/types';
import { resumeFin, type EntreeFin } from './fin';

const seance = (jour: string): SeancePrevue => ({
  id: `seance-${jour}`,
  jour,
  notionPrincipale: 'extremum',
  titre: `S ${jour}`,
  domaine: 'analyse',
  etapeId: 'e3',
  minutes: 35,
  etapes: [],
  raison: '',
  statut: 'prevue'
});

const t = (id: string, m: Partial<Tentative> = {}): Tentative => ({
  id,
  activiteId: 'a',
  notions: ['extremum'],
  geste: 'appliquer',
  jour: '2026-12-09',
  instant: '2026-12-09T10:00:00Z',
  contexte: 'seance',
  seanceId: 'seance-2026-12-09',
  resultat: 'reussi',
  autonomie: 'seul',
  inedit: true,
  delaiJours: null,
  confusions: [],
  dureeSecondes: 600,
  ...m
});

const etape: EtapePlanifiee = {
  id: 'e3',
  numero: 3,
  titre: 'Dérivation',
  domaine: 'analyse',
  notions: [],
  debut: '2026-12-07',
  fin: '2026-12-11',
  statut: 'en-cours',
  seances: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10'].map((j, i) => ({
    jour: j,
    titre: `S ${j}`,
    type: 'nouveaute' as const,
    statut: i < 3 ? ('faite' as const) : ('a-venir' as const),
    seanceId: `seance-${j}`
  }))
};

const plan: Plan = {
  calculeLe: '2026-12-09',
  dateCible: '2027-03-16',
  phases: [],
  etapes: [etape],
  seances: Object.fromEntries(['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10'].map((j) => [j, seance(j)]))
};

const entree = (m: Partial<EntreeFin> = {}): EntreeFin => ({
  seance: seance('2026-12-09'),
  plan,
  tentatives: [t('t1'), t('t2', { resultat: 'echoue' }), t('t3', { autonomie: 'indice' }), t('autre', { seanceId: 'seance-2026-12-08', jour: '2026-12-08' })],
  erreurs: [
    { id: 'e', creeLe: '2026-12-09', activiteId: 'a', tentativeId: 't2', notions: ['extremum'], confusions: [], explication: 'Croissante ne suffit pas.', explicationOrigine: 'lemme', tentatives: ['t2'], statut: 'active' }
  ],
  memoire: { 'notion:extremum': { id: 'notion:extremum', echeance: '2026-12-16', stabilite: 3, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-09' } },
  niveaux: { extremum: 'en-cours' },
  titreNotion: (id) => (id === 'extremum' ? 'Extremum local' : undefined),
  joursTravailles: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'],
  ...m
});

describe('bilan de fin de séance', () => {
  it('compte le temps et les réussites seules de cette séance seulement', () => {
    const r = resumeFin(entree());
    expect(r.nombre).toBe(3);
    expect(r.minutes).toBe(30);
    expect(r.reussiSeul).toBe(1);
  });

  it('préfère le temps mesuré par le lecteur', () => {
    expect(resumeFin(entree({ secondesMesurees: 2040 })).minutes).toBe(34);
  });

  it("situe la séance sur le chemin de l'étape et annonce la suite", () => {
    const r = resumeFin(entree());
    expect(r.index).toBe(2);
    expect(r.libelleChemin).toBe('Étape 3 : 3 séances sur 4');
    expect(r.prochain).toMatchObject({ titre: 'S 2026-12-10', jour: '2026-12-10', id: 'seance-2026-12-10' });
  });

  it('dit ce qui a changé et quand la notion revient', () => {
    const r = resumeFin(entree({ niveaux: { extremum: 'acquis' } }));
    expect(r.acquis).toEqual(['Extremum local']);
    expect(r.aRevoir).toEqual([{ notion: 'Extremum local', explication: 'Croissante ne suffit pas.' }]);
    expect(r.retour).toBe('2026-12-16');
  });

  it("prolonge le chemin jusqu'au point suivant après la dernière séance de l'étape", () => {
    const r = resumeFin(entree({ seance: seance('2026-12-10') }));
    expect(r.points).toHaveLength(4);
    const p2: Plan = { ...plan, seances: { ...plan.seances, '2026-12-14': seance('2026-12-14') } };
    const r2 = resumeFin(entree({ seance: seance('2026-12-10'), plan: p2 }));
    expect(r2.points.at(-1)!.jour).toBe('2026-12-14');
    expect(r2.index).toBe(3);
  });

  it('remplit les cases de la semaine', () => {
    const r = resumeFin(entree());
    expect(r.semaine.filter((c) => c.faite).map((c) => c.jour)).toEqual(['2026-12-08', '2026-12-09']);
    expect(r.semaine.find((c) => c.seance)!.jour).toBe('2026-12-09');
  });
});
