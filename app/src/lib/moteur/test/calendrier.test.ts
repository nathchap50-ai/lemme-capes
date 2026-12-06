import { describe, expect, it } from 'vitest';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import type { Reglages } from '$lib/types';
import { decouperPhases, estJourDeSeance, joursDeSeance, minutesDuJour } from '../calendrier';
import { baseRealiste } from './fixtures';

const reglages = (m: Partial<Reglages> = {}): Reglages => ({ ...reglagesParDefaut('2026-12-07'), ...m });

describe('calendrier', () => {
  it('donne le temps du week-end quand il diffère', () => {
    const r = reglages({ joursTravailles: [0, 1, 2, 3, 4, 5, 6], minutesWeekend: 90 });
    expect(minutesDuJour(r, '2026-12-11')).toBe(45); // vendredi
    expect(minutesDuJour(r, '2026-12-12')).toBe(90); // samedi
    expect(minutesDuJour(reglages({ joursTravailles: [0, 1, 2, 3, 4, 5, 6] }), '2026-12-12')).toBe(45);
  });

  it('exclut fériés et dates bloquées, et passe le changement d’heure sans décalage', () => {
    const r = reglages({ joursTravailles: [0, 1, 2, 3, 4, 5, 6], datesBloquees: ['2026-12-09'] });
    expect(minutesDuJour(r, '2026-12-25')).toBe(0);
    expect(minutesDuJour(r, '2027-01-01')).toBe(0);
    expect(minutesDuJour(r, '2026-12-09')).toBe(0);
    // Passage à l'heure d'été le 28 mars 2027 (jour de Pâques) : ni trou ni doublon ;
    // seul le lundi de Pâques (29 mars) est retiré.
    expect(joursDeSeance(r, '2027-03-25', '2027-03-31')).toEqual(['2027-03-25', '2027-03-26', '2027-03-27', '2027-03-28', '2027-03-30', '2027-03-31']);
    expect(minutesDuJour(reglages({ exclureFeries: false }), '2026-12-25')).toBe(45);
  });

  it('allège une semaine en retirant des séances, réparties dans la semaine', () => {
    const r = reglages({ semainesAllegees: { '2026-12-14': 0.5 } });
    const semaine = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18'];
    const gardes = semaine.filter((j) => estJourDeSeance(r, j));
    expect(gardes).toEqual(['2026-12-14', '2026-12-16', '2026-12-18']);
    // 3 séances au lieu de 5 : la charge totale vaut environ la moitié.
    const total = semaine.reduce((s, j) => s + minutesDuJour(r, j), 0);
    expect(total).toBeGreaterThanOrEqual(0.4 * 5 * 45);
    expect(total).toBeLessThanOrEqual(0.6 * 5 * 45);
    expect(estJourDeSeance(reglages({ semainesAllegees: { '2026-12-14': 0 } }), '2026-12-16')).toBe(false);
    // Les autres semaines ne bougent pas.
    expect(minutesDuJour(r, '2026-12-21')).toBe(45);
  });

  it('ne planifie rien sans jour travaillé ou sans minutes', () => {
    expect(joursDeSeance(reglages({ joursTravailles: [] }), '2026-12-07', '2027-03-13')).toEqual([]);
    expect(joursDeSeance(reglages({ minutesParJour: 0 }), '2026-12-07', '2027-03-13')).toEqual([]);
    expect(joursDeSeance(reglages(), '2027-04-01', '2027-03-13')).toEqual([]);
  });
});

describe('phases', () => {
  it('suit 45 / 30 / 25 % quand le temps suffit', () => {
    const d = decouperPhases(100, 20);
    expect(d).toMatchObject({ decouvrir: 45, croiser: 30, sujets: 25 });
  });

  it('allonge Découvrir sur Croiser puis sur Sujets, sans passer sous 20 % chacune', () => {
    expect(decouperPhases(100, 55)).toMatchObject({ decouvrir: 55, croiser: 20, sujets: 25 });
    expect(decouperPhases(100, 90)).toMatchObject({ decouvrir: 60, croiser: 20, sujets: 20, decouvrirMax: 60 });
  });

  it('descend jusqu’à 10 % et 15 % seulement pour donner un jour à chaque étape', () => {
    expect(decouperPhases(100, 300, 40)).toMatchObject({ decouvrir: 60, croiser: 20, sujets: 20 });
    expect(decouperPhases(100, 300, 70)).toMatchObject({ decouvrir: 70, croiser: 10, sujets: 20, decouvrirMax: 70 });
    expect(decouperPhases(100, 300, 90)).toMatchObject({ decouvrir: 75, croiser: 10, sujets: 15, decouvrirMax: 75 });
    // Avec assez de temps, le nombre d'étapes ne change rien.
    expect(decouperPhases(100, 20, 10)).toMatchObject({ decouvrir: 45, croiser: 30, sujets: 25 });
  });

  it('s’adapte à un départ tardif', () => {
    expect(decouperPhases(4, 10)).toMatchObject({ decouvrir: 3, croiser: 0, sujets: 1 });
    expect(decouperPhases(2, 10)).toMatchObject({ decouvrir: 2, croiser: 0, sujets: 0 });
    expect(decouperPhases(0)).toMatchObject({ decouvrir: 0, croiser: 0, sujets: 0 });
  });

  it('la base de test est valide', () => {
    expect(baseRealiste().avertissements).toEqual([]);
  });
});
