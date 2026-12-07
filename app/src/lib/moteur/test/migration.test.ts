/**
 * Historique d'avant les chemins (séances datées `seance-AAAA-MM-JJ`) : rien ne se perd. Les séances
 * faites restent faites, avec leur id, dans le chemin par défaut ; le travail compte ; la suite
 * reprend au numéro suivant.
 */
import { describe, expect, it } from 'vitest';
import type { Tentative } from '$lib/types';
import { calculerPlan, toutesLesSeancesFaites } from '..';
import { indexerHistorique } from '../historique';
import { baseRealiste, entree, tentative } from './fixtures';

const base = baseRealiste();

/** Trois séances faites à l'ancienne : une avec statut du lecteur, une sans, une très ancienne sans `seanceId`. */
function ancienHistorique(): { tentatives: Tentative[]; statuts: Record<string, 'terminee' | 'en-cours'> } {
  const tentatives = [
    tentative({ activiteId: 'derivabilite-qcm', jour: '2026-12-01', instant: '2026-12-01T10:00:00Z', seanceId: 'seance-2026-12-01' }, base),
    tentative({ activiteId: 'derivabilite-calcul', jour: '2026-12-01', instant: '2026-12-01T10:10:00Z', seanceId: 'seance-2026-12-01' }, base),
    tentative({ activiteId: 'extremum-qcm', jour: '2026-12-02', instant: '2026-12-02T10:00:00Z', seanceId: 'seance-2026-12-02', resultat: 'echoue' }, base),
    // Format plus ancien encore : contexte « seance » sans id de séance.
    tentative({ activiteId: 'rolle-qcm', jour: '2026-12-03', instant: '2026-12-03T10:00:00Z', seanceId: undefined }, base),
    // Entraînement libre : compte pour les notions, pas comme séance.
    tentative({ activiteId: 'proba-cond-qcm', jour: '2026-12-03', instant: '2026-12-03T18:00:00Z', contexte: 'libre', seanceId: undefined }, base)
  ];
  return { tentatives, statuts: { 'seance-2026-12-01': 'terminee' } };
}

describe('historique à l’ancien format', () => {
  const { tentatives, statuts } = ancienHistorique();
  const e = entree(base, { tentatives, statutsSeances: statuts, reglages: { dateDebut: '2026-12-01' } });

  it('reconnaît les séances datées faites, dans l’ordre', () => {
    const faites = toutesLesSeancesFaites(indexerHistorique(tentatives, statuts));
    expect(faites.map((s) => [s.id, s.jour])).toEqual([
      ['seance-2026-12-01', '2026-12-01'],
      ['seance-2026-12-02', '2026-12-02'],
      ['seance-2026-12-03', '2026-12-03']
    ]);
  });

  it('les garde faites dans le chemin par défaut, avec leur id, et numérote la suite', () => {
    const plan = calculerPlan(e);
    expect(plan.chemin).toBe('general');
    expect(plan.suite!.slice(0, 3).map((s) => [s.id, s.numero, s.statut, s.jour])).toEqual([
      ['seance-2026-12-01', 1, 'faite', '2026-12-01'],
      ['seance-2026-12-02', 2, 'faite', '2026-12-02'],
      ['seance-2026-12-03', 3, 'faite', '2026-12-03']
    ]);
    expect(plan.prochaine).toMatchObject({ id: 'seance-general-4', numero: 4, statut: 'prevue' });
    expect(plan.rythme?.faites).toBe(3);
    // Les points du chemin portent les anciens ids.
    expect(plan.etapes[0].seances.filter((p) => p.statut === 'faite').map((p) => p.seanceId)).toContain('seance-2026-12-01');
  });

  it('compte tout le travail : notions réussies non réintroduites, échec gardé', () => {
    const plan = calculerPlan(e);
    const nouvelles = plan.suite!.filter((s) => s.statut !== 'faite' && s.type === 'nouveaute').map((s) => s.notionPrincipale);
    for (const n of ['derivabilite', 'rolle', 'proba-cond']) expect(nouvelles).not.toContain(n);
  });

  it('une ancienne séance laissée en pause se reprend', () => {
    const p = calculerPlan({ ...e, statutsSeances: { ...statuts, 'seance-2026-12-04': 'en-cours' }, tentatives: [...tentatives, tentative({ activiteId: 'convexite-qcm', jour: '2026-12-04', instant: '2026-12-04T10:00:00Z', seanceId: 'seance-2026-12-04' }, base)] });
    expect(p.prochaine).toMatchObject({ id: 'seance-2026-12-04', statut: 'en-cours', numero: 4 });
  });

  it('un autre chemin ne s’approprie pas les séances datées, mais profite du travail fait', () => {
    const autre = baseRealiste();
    autre.chemins = new Map([
      [
        'capes-bac5',
        {
          profil: 'capes-bac5',
          bases: [],
          rappels: [],
          aConsulter: [],
          chemins: [
            { id: 'general', titre: 'Général', description: '', epreuves: [], etapes: autre.parcours.get('capes-bac5')!.etapes, parDefaut: true },
            { id: 'analyse', titre: 'Analyse', description: '', epreuves: [], etapes: autre.parcours.get('capes-bac5')!.etapes.slice(0, 1) }
          ]
        }
      ]
    ]);
    const p = calculerPlan({ ...e, base: autre, chemin: 'analyse' });
    expect(p.suite!.filter((s) => s.statut === 'faite')).toEqual([]);
    expect(p.prochaine?.id).toBe('seance-analyse-1');
    expect(p.prochaine?.notionPrincipale).not.toBe('derivabilite');
  });
});
