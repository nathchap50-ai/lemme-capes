import { describe, expect, it } from 'vitest';
import type { EtapePlanifiee, Plan } from '$lib/types';
import { construireRoute, ESPACEMENT } from './route';

const etape = (numero: number, debut: string, fin: string, statut: EtapePlanifiee['statut']): EtapePlanifiee => ({
  id: `e${numero}`,
  numero,
  titre: `Étape ${numero}`,
  domaine: 'analyse',
  notions: [],
  debut,
  fin,
  statut,
  seances: []
});

const plan = (statuts: EtapePlanifiee['statut'][]): Plan => ({
  calculeLe: '2026-12-09',
  dateCible: '2027-03-16',
  phases: [
    { id: 'decouvrir', titre: 'Découvrir', debut: '2026-12-01', fin: '2026-12-18' },
    { id: 'croiser', titre: 'Croiser', debut: '2026-12-21', fin: '2027-01-29' },
    { id: 'sujets', titre: 'Sujets', debut: '2027-02-01', fin: '2027-03-12' }
  ],
  etapes: [etape(1, '2026-12-01', '2026-12-04', statuts[0]), etape(2, '2026-12-07', '2026-12-11', statuts[1]), etape(3, '2026-12-14', '2026-12-18', statuts[2])],
  seances: {}
});

describe('la route sur la feuille', () => {
  it('place départ, étapes, phases et écrits de bas en haut', () => {
    const r = construireRoute(plan(['faite', 'en-cours', 'a-venir']), '2026-12-09', '2027-03-16');
    expect(r.jalons.map((j) => j.type)).toEqual(['depart', 'etape', 'etape', 'etape', 'phase', 'phase', 'ecrits']);
    expect(r.jalons[0].y).toBeGreaterThan(r.jalons[1].y);
    expect(r.jalons[0].y - r.jalons[1].y).toBe(ESPACEMENT);
    expect(r.jalons.at(-1)!.y).toBeGreaterThan(0);
    expect(r.hauteur).toBeGreaterThan(r.jalons[0].y);
  });

  it("met le repère sur l'étape en cours, l'encre avant, le crayon après", () => {
    const r = construireRoute(plan(['faite', 'en-cours', 'a-venir']), '2026-12-09', '2027-03-16');
    expect(r.courant).toBe(2);
    expect(r.jalons.map((j) => j.statut)).toEqual(['faite', 'faite', 'courante', 'a-venir', 'a-venir', 'a-venir', 'a-venir']);
    expect(r.chemins.fait.match(/C /g)).toHaveLength(2);
    expect(r.chemins.avenir.match(/C /g)).toHaveLength(4);
  });

  it('passe sur la phase « Croiser » une fois les étapes faites', () => {
    const r = construireRoute(plan(['faite', 'faite', 'faite']), '2027-01-05', '2027-03-16');
    expect(r.jalons[r.courant].id).toBe('phase-croiser');
  });

  it('reste au dernier jalon atteint un jour entre deux étapes', () => {
    const r = construireRoute(plan(['faite', 'a-venir', 'a-venir']), '2026-12-05', '2027-03-16');
    expect(r.jalons[r.courant].numero).toBe(1);
  });

  it('arrive aux écrits le jour J', () => {
    const r = construireRoute(plan(['faite', 'faite', 'faite']), '2027-03-16', '2027-03-16');
    expect(r.jalons[r.courant].type).toBe('ecrits');
    expect(r.chemins.avenir).toBe('');
  });

  it('commence au départ avant le premier jour', () => {
    const r = construireRoute(plan(['a-venir', 'a-venir', 'a-venir']), '2026-11-20', '2027-03-16');
    expect(r.courant).toBe(0);
    expect(r.chemins.fait).toBe('');
  });
});
