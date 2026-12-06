import { describe, expect, it } from 'vitest';
import type { Tentative } from '$lib/types';
import { aRetravailler, avancerSerie, avecBrouillon, bilanSerie, classerSeries, cleBrouillonSerie, nouvelleSerie } from './series';

const t = (id: string, activiteId: string, resultat: Tentative['resultat'], autonomie: Tentative['autonomie'] = 'seul'): Tentative => ({
  id,
  activiteId,
  notions: [],
  geste: 'appliquer',
  jour: '2027-01-10',
  instant: '2027-01-10T10:00:00Z',
  contexte: 'libre',
  resultat,
  autonomie,
  inedit: false,
  delaiJours: null,
  confusions: []
});

describe('séries d’entraînement libre', () => {
  const s0 = nouvelleSerie('serie-1', 'Série', ['a', 'notion:n', 'b'], '2027-01-10', '2027-01-10T10:00:00Z');

  it('avance élément par élément et se termine après le dernier', () => {
    let s = avancerSerie(s0, 't1', '2027-01-10T10:05:00Z');
    expect(s.position).toBe(1);
    expect(s.statut).toBe('en-cours');
    s = avancerSerie(s, undefined, '2027-01-10T10:06:00Z');
    s = avancerSerie(s, 't2', '2027-01-10T10:09:00Z');
    expect(s.statut).toBe('terminee');
    expect(s.termineeLe).toBe('2027-01-10T10:09:00Z');
    expect(s.tentatives).toEqual(['t1', 't2']);
  });

  it('garde la réponse commencée, puis l’oublie une fois l’élément terminé', () => {
    const s = avecBrouillon(s0, { texte: 'Soit n…' }, '2027-01-10T10:01:00Z');
    expect(s.brouillons?.[cleBrouillonSerie(s)]).toEqual({ texte: 'Soit n…' });
    expect(avancerSerie(s, 't1', '2027-01-10T10:02:00Z').brouillons).toEqual({});
  });

  it('fait le bilan et retrouve les activités qui ont résisté', () => {
    const s = { ...s0, position: 3, statut: 'terminee' as const, tentatives: ['t1', 't2', 't3'] };
    const toutes = [t('t1', 'a', 'reussi'), t('t2', 'b', 'reussi', 'indice'), t('t3', 'c', 'echoue'), t('autre', 'd', 'echoue')];
    expect(bilanSerie(s, toutes)).toEqual({ faites: 3, seul: 1, restants: 0 });
    expect(aRetravailler(s, toutes)).toEqual(['b', 'c']);
  });

  it('range les séries en cours et l’historique, des plus récentes aux plus anciennes', () => {
    const a = { ...s0, id: 'a', vueLe: '2027-01-08T00:00:00Z' };
    const b = { ...s0, id: 'b', vueLe: '2027-01-09T00:00:00Z', statut: 'terminee' as const };
    const c = { ...s0, id: 'c', vueLe: '2027-01-10T00:00:00Z' };
    const r = classerSeries([a, b, c]);
    expect(r.enCours.map((x) => x.id)).toEqual(['c', 'a']);
    expect(r.terminees.map((x) => x.id)).toEqual(['b']);
  });
});
