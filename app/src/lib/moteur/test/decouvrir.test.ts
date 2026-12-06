import { describe, expect, it } from 'vitest';
import type { EtapeParcours } from '$lib/types';
import { allouerJours, creneauxIdeaux, planifierDecouvrir, repartir, type EtatDecouvrir } from '../decouvrir';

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

  it('accorde un jour à chaque étape, puis partage le reste sans dépasser le besoin', () => {
    expect(allouerJours(10, [5, 5, 1], [1, 1, 1])).toEqual([5, 4, 1]);
    expect(allouerJours(3, [5, 1, 4], [1, 1, 1])).toEqual([1, 1, 1]);
    expect(allouerJours(6, [6, 6], [3, 1])).toEqual([4, 2]);
    expect(allouerJours(20, [2, 3], [1, 1])).toEqual([2, 3]);
    expect(allouerJours(1, [2, 3, 1], [1, 1, 1], [false, false, true])).toEqual([0, 0, 1]);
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

  it('regroupe ensuite deux ou trois notions par séance, et n’allonge qu’en dernier', () => {
    // 5 jours prévus : deux notions par séance suffisent, Découvrir ne s'allonge pas.
    const r2 = planifierDecouvrir(creneaux, vierge(), 5, 7, 3, importance);
    expect(r2).toMatchObject({ parSeance: 2, survol: [] });
    expect(r2.groupes.map((g) => g.notions.join())).toEqual(['a1,a2', 'a3', '', 'b1,b2', '']);
    // 3 jours prévus, 4 possibles : même à trois notions par séance il faut un jour de plus.
    const r = planifierDecouvrir(creneaux, vierge(), 3, 4, 3, importance);
    expect(r.parSeance).toBe(3);
    expect(r.groupes).toHaveLength(4);
    expect(r.groupes[0].notions).toEqual(['a1', 'a2', 'a3']);
  });

  it('en dernier recours, met des notions en survol sans sacrifier d’étape', () => {
    const r = planifierDecouvrir(creneaux, vierge(), 2, 4, 1, importance);
    // Deux jours chacune : les bilans cèdent leur place, puis la notion la moins importante de A.
    expect(r.survol).toEqual(['a3']);
    expect(r.groupes.map((g) => g.notions.join())).toEqual(['a1', 'a2', 'b1', 'b2']);
    // Avec trois jours, A garde la priorité (plus de besoin, plus de poids).
    const r3 = planifierDecouvrir(creneaux, vierge(), 2, 3, 1, importance, [2, 1]);
    expect(r3.groupes.map((g) => g.notions.join())).toEqual(['a1', 'a2', 'b1']);
    expect(r3.survol).toEqual(['a3', 'b2']);
  });

  it('garde d’abord, dans une étape, les notions dont d’autres dépendent', () => {
    const imp = (n: string) => (n === 'a3' ? 10 : 1);
    const r = planifierDecouvrir(creneaux, vierge(), 2, 2, 1, imp);
    expect(r.groupes.map((g) => g.notions.join())).toEqual(['a3', 'b1']);
  });

  it('une étape commencée a eu ses jours : ses restes passent après les étapes pas encore vues', () => {
    const etat = vierge();
    etat.introduites = new Set(['a1']);
    // Deux jours : B garde le sien, A en reçoit un sur le partage ; les bilans cèdent leur place.
    const r = planifierDecouvrir(creneaux, etat, 2, 2, 1, importance);
    expect(r.groupes.map((g) => g.notions.join())).toEqual(['a2', 'b1']);
    // Un seul jour : il va à B, jamais vue ; le reste de A part en survol.
    const r1 = planifierDecouvrir(creneaux, etat, 1, 1, 1, importance);
    expect(r1.groupes.map((g) => g.notions.join())).toEqual(['b1']);
    expect(r1.survol).toEqual(['a2', 'a3', 'b2']);
  });

  it('peut s’allonger jusqu’à la limite pour garder un jour à chaque étape pas encore vue', () => {
    const r = planifierDecouvrir(creneaux, vierge(), 1, 1, 3, importance, [], 3);
    expect(r.groupes.map((g) => g.etape)).toEqual([0, 1]);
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
