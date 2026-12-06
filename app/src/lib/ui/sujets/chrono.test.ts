import { describe, expect, it } from 'vitest';
import type { Annale, SujetChrono } from '$lib/types';
import {
  arreter,
  bilanComplet,
  compterBilans,
  demarrer,
  dureeDuSujet,
  dureeParlee,
  ecoule,
  etatEnSuspens,
  exercicesTentes,
  formatDuree,
  formatHorloge,
  gesteDuSujet,
  mettreEnPause,
  nouveauSujet,
  reprendre,
  reprendreApresFermeture,
  restant,
  tempsRestant,
  terminerComposition
} from './chrono';

const T0 = Date.parse('2027-01-20T08:00:00Z');
const min = (n: number) => T0 + n * 60_000;

const annale: Annale = {
  id: 's',
  titre: 'Sujet',
  epreuve: 'ecrit-disciplinaire',
  presentation: '',
  exercices: [
    { id: 'probleme-1', numero: 1, titre: 'Problème 1', parties: [], notions: ['a'] },
    { id: 'probleme-2', numero: 2, titre: 'Problème 2', parties: [], notions: ['b'] }
  ],
  jury: [],
  notions: ['a', 'b'],
  chemin: 'annales/s.md',
  origine: 'officiel',
  relecture: { statut: 'relu' }
};

describe('minuteur', () => {
  it('compte le temps en marche et le garde à l’arrêt', () => {
    let m: { secondes: number; reprisLe?: string } = demarrer({ secondes: 0 }, T0);
    expect(ecoule(m, min(10))).toBe(600);
    m = arreter(m, min(10));
    expect(m.reprisLe).toBeUndefined();
    expect(ecoule(m, min(60))).toBe(600);
    m = demarrer(m, min(60));
    expect(ecoule(m, min(65))).toBe(900);
    expect(restant(m, 1000, min(65))).toBe(100);
    expect(restant(m, 100, min(65))).toBe(0);
    expect(demarrer(m, min(70))).toBe(m);
  });

  it('formate les durées', () => {
    expect(formatHorloge(5 * 3600)).toBe('5:00:00');
    expect(formatHorloge(19 * 60 + 58)).toBe('19:58');
    expect(formatHorloge(-3)).toBe('00:00');
    expect(formatDuree(4 * 3600 + 12 * 60 + 30)).toBe('4 h 12');
    expect(formatDuree(5 * 3600)).toBe('5 h');
    expect(formatDuree(35 * 60)).toBe('35 min');
    expect(formatDuree(20)).toBe("moins d'une minute");
    expect(dureeParlee(2.5 * 3600)).toBe('2 heures 30 minutes');
    expect(dureeParlee(60)).toBe('1 minute');
  });
});

describe('sujet en conditions réelles', () => {
  it('prend la durée du sujet, puis celle de l’épreuve du profil', () => {
    expect(dureeDuSujet({ ...annale, dureeMinutes: 240 })).toBe(240);
    const profil = { voie: 'bac3', epreuves: [{ id: 'ecrit-disciplinaire', dureeMinutes: 270 }] } as never;
    expect(dureeDuSujet(annale, profil)).toBe(270);
    expect(dureeDuSujet({ ...annale, epreuve: 'x' }, profil)).toBe(240);
    expect(dureeDuSujet(annale)).toBe(300);
  });

  it('compte les pauses et termine la composition', () => {
    let s = nouveauSujet(annale, 300, '2027-01-20', T0);
    expect(s.etape).toBe('composition');
    s = mettreEnPause(s, min(90));
    expect(s.pauses).toBe(1);
    expect(tempsRestant(s, min(500))).toBe(210 * 60);
    expect(mettreEnPause(s, min(91))).toBe(s);
    s = reprendre(s, min(100));
    expect(tempsRestant(s, min(110))).toBe(200 * 60);
    s = terminerComposition(s, min(400));
    expect(s.etape).toBe('copie');
    expect(s.secondes).toBe(300 * 60);
    expect(s.reprisLe).toBeUndefined();
  });

  it('arrête le temps au dernier signe de vie après une fermeture de l’app', () => {
    const s: SujetChrono = { ...nouveauSujet(annale, 300, '2027-01-20', T0), vuLe: new Date(min(30)).toISOString() };
    expect(reprendreApresFermeture(s, min(31))).toBe(s);
    const r = reprendreApresFermeture(s, min(24 * 60));
    expect(r.reprisLe).toBeUndefined();
    expect(r.secondes).toBe(30 * 60);
    expect(r.pauses).toBe(1);
    expect(etatEnSuspens(r, min(24 * 60))).toBe('30 min de composition, 4 h 30 restantes');
  });

  it('prépare le bilan par exercice', () => {
    const s = { ...nouveauSujet(annale, 300, '2027-01-20', T0), bilans: { 'probleme-1': 'partiel' as const } };
    expect(bilanComplet(annale, s)).toBe(false);
    const complet = { ...s, bilans: { ...s.bilans, 'probleme-2': 'non-aborde' as const } };
    expect(bilanComplet(annale, complet)).toBe(true);
    expect(exercicesTentes(annale, complet).map((x) => [x.exercice.id, x.resultat])).toEqual([['probleme-1', 'partiel']]);
    expect(compterBilans(complet)).toEqual({ reussi: 0, partiel: 1, echoue: 0, 'non-aborde': 1 });
    expect(gesteDuSujet(annale)).toBe('rediger-preuve');
    expect(gesteDuSujet({ ...annale, epreuve: 'ecrit-applique' })).toBe('appliquer');
  });
});

import { palierFranchi } from './horloge.svelte';

describe('annonces du minuteur', () => {
  it('signale un palier franchi une seule fois', () => {
    expect(palierFranchi(1801, 1800)).toBe(1800);
    expect(palierFranchi(1800, 1799)).toBeUndefined();
    expect(palierFranchi(4000, 3000)).toBe(3600);
  });
});
