import { describe, expect, it } from 'vitest';
import type { EtapeParcours } from '$lib/types';
import { creneauxIdeaux, planifierDecouvrir, repartir, type EtatDecouvrir } from '../decouvrir';

const etapes: EtapeParcours[] = [
  { id: 'a', titre: 'A', domaine: 'analyse', notions: ['a1', 'a2', 'a3'] },
  { id: 'b', titre: 'B', domaine: 'geometrie', notions: ['b1', 'b2'] }
];
const vierge = (): EtatDecouvrir => ({ introduites: new Set(), bilans: new Set(), revisions: [0, 0] });
const importance = (n: string) => (n.startsWith('a') ? 2 : 1);

describe('répartition', () => {
  it('répartit exactement le total selon les poids', () => {
    expect(repartir(10, [3, 1])).toEqual([8, 2]);
    expect(repartir(3, [1, 1, 1])).toEqual([1, 1, 1]);
    expect(repartir(0, [1, 2])).toEqual([0, 0]);
    expect(repartir(4, [0, 0])).toEqual([2, 2]);
  });
});

describe('créneaux de Découvrir', () => {
  it('introduit chaque notion une fois, dans l’ordre, et termine chaque étape par un bilan', () => {
    const c = creneauxIdeaux(etapes, 7, [1, 1]);
    expect(c.map((x) => (x.type === 'nouveaute' ? x.notion : x.type))).toEqual(['a1', 'a2', 'a3', 'bilan', 'b1', 'b2', 'bilan']);
  });

  it('place les jours en plus en révisions, davantage pour l’étape la plus pondérée et vers la fin', () => {
    const c = creneauxIdeaux(etapes, 7 + 8, [3, 1]);
    const revA = c.filter((x) => x.type === 'revision' && x.etape === 0).length;
    const revB = c.filter((x) => x.type === 'revision' && x.etape === 1).length;
    expect(revA + revB).toBe(8);
    expect(revA).toBeGreaterThan(revB);
    expect(c[0]).toMatchObject({ type: 'nouveaute', notion: 'a1' });
    const apres = (notion: string) => {
      const i = c.findIndex((x) => x.type === 'nouveaute' && x.notion === notion);
      let n = 0;
      while (c[i + 1 + n]?.type === 'revision') n++;
      return n;
    };
    expect(apres('a1')).toBeLessThan(apres('a3'));
  });
});

describe('ajustement au temps restant', () => {
  const creneaux = creneauxIdeaux(etapes, 12, [1, 1]);

  it('ne change rien quand tout tient', () => {
    const r = planifierDecouvrir(creneaux, vierge(), 12, 20, 3, importance);
    expect(r.groupes).toHaveLength(12);
    expect(r.survol).toEqual([]);
  });

  it('retire d’abord des révisions', () => {
    const r = planifierDecouvrir(creneaux, vierge(), 9, 20, 3, importance);
    expect(r.groupes).toHaveLength(9);
    expect(r.groupes.filter((g) => g.type === 'nouveaute')).toHaveLength(5);
    expect(r.groupes.filter((g) => g.type === 'bilan')).toHaveLength(2);
  });

  it('allonge ensuite, puis regroupe deux ou trois notions par séance', () => {
    expect(planifierDecouvrir(creneaux, vierge(), 5, 7, 3, importance)).toMatchObject({ parSeance: 1, survol: [] });
    const r = planifierDecouvrir(creneaux, vierge(), 3, 4, 3, importance);
    expect(r.parSeance).toBe(3);
    expect(r.groupes).toHaveLength(4);
    expect(r.groupes[0].notions).toEqual(['a1', 'a2', 'a3']);
  });

  it('en dernier recours, met en survol les notions les moins importantes et le dit', () => {
    const r = planifierDecouvrir(creneaux, vierge(), 2, 4, 1, importance);
    expect(r.survol.length).toBeGreaterThan(0);
    expect(r.survol.sort()).toEqual(['b1', 'b2']);
    // L'étape B, pas commencée, perd aussi son bilan.
    expect(r.groupes.map((g) => g.type)).toEqual(['nouveaute', 'nouveaute', 'nouveaute', 'bilan']);
  });

  it('reprend là où le candidat en est', () => {
    const etat = vierge();
    etat.introduites = new Set(['a1', 'a2', 'a3']);
    etat.bilans.add(0);
    const r = planifierDecouvrir(creneaux, etat, 10, 10, 3, importance);
    expect(r.groupes[0]).toMatchObject({ type: 'nouveaute', notions: ['b1'] });
    expect(r.groupes.at(-1)).toMatchObject({ type: 'bilan', etape: 1 });
  });
});
