import { describe, expect, it } from 'vitest';
import type { EtapePlanifiee, Plan } from '$lib/types';
import { bornerDecalage, construireRoute, decalageClavier, decalageDepuisEcran, ESPACEMENT, PAS_CLAVIER } from './route';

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

describe('se déplacer sur la feuille', () => {
  const r = construireRoute(plan(['faite', 'en-cours', 'a-venir']), '2026-12-09', '2027-03-16');
  const ici = r.jalons[r.courant];

  it('suit le geste : tirer vers le bas fait voir plus loin sur la route', () => {
    const d = decalageDepuisEcran(0, 100);
    expect(d.y).toBeLessThan(-100);
    expect(decalageDepuisEcran(50, 0).x).toBe(-50);
  });

  it('ne laisse pas la vue quitter la feuille', () => {
    const loin = bornerDecalage(r, { x: 5000, y: -5000 });
    expect(loin.x).toBe(r.largeur / 2);
    expect(ici.y + loin.y).toBe(-ESPACEMENT / 2);
    const avant = bornerDecalage(r, { x: 0, y: 9000 });
    expect(ici.y + avant.y).toBe(r.hauteur + ESPACEMENT / 2);
  });

  it('atteint le départ et les écrits', () => {
    const depart = r.jalons[0];
    const ecrits = r.jalons.at(-1)!;
    expect(bornerDecalage(r, { x: 0, y: depart.y - ici.y }).y).toBe(depart.y - ici.y);
    expect(bornerDecalage(r, { x: 0, y: ecrits.y - ici.y }).y).toBe(ecrits.y - ici.y);
  });

  it('déplace la vue avec les flèches, et ignore les autres touches', () => {
    expect(decalageClavier('ArrowUp')).toEqual({ x: 0, y: -PAS_CLAVIER });
    expect(decalageClavier('ArrowRight')).toEqual({ x: PAS_CLAVIER, y: 0 });
    expect(decalageClavier('Enter')).toBeNull();
  });
});
