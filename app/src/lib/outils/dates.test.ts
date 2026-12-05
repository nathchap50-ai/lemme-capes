import { describe, expect, it } from 'vitest';
import {
  ajouterJours,
  ecartJours,
  estFerie,
  formatCourt,
  formatLong,
  jourSemaine,
  joursFeries,
  lundiDe,
  paques,
  plageJours
} from './dates';

describe('dates', () => {
  it('ajoute des jours en traversant les mois et le changement d’heure', () => {
    expect(ajouterJours('2026-12-30', 3)).toBe('2027-01-02');
    expect(ajouterJours('2027-03-27', 2)).toBe('2027-03-29');
    expect(ajouterJours('2027-03-01', -1)).toBe('2027-02-28');
  });

  it('calcule les écarts', () => {
    expect(ecartJours('2026-12-07', '2027-03-16')).toBe(99);
    expect(ecartJours('2027-03-16', '2026-12-07')).toBe(-99);
  });

  it('numérote les jours à la française', () => {
    expect(jourSemaine('2026-12-07')).toBe(0); // lundi
    expect(jourSemaine('2026-12-13')).toBe(6); // dimanche
    expect(lundiDe('2026-12-10')).toBe('2026-12-07');
    expect(lundiDe('2026-12-07')).toBe('2026-12-07');
  });

  it('formate en français', () => {
    expect(formatLong('2026-12-07')).toBe('Lundi 7 décembre');
    expect(formatCourt('2026-12-01')).toBe('Mar. 1er déc.');
  });

  it('connaît Pâques et les jours fériés', () => {
    expect(paques(2027)).toBe('2027-03-28');
    expect(joursFeries(2027)).toContain('2027-03-29'); // lundi de Pâques
    expect(estFerie('2026-12-25')).toBe(true);
    expect(estFerie('2026-12-24')).toBe(false);
  });

  it('énumère une plage', () => {
    expect(plageJours('2026-12-30', '2027-01-01')).toEqual(['2026-12-30', '2026-12-31', '2027-01-01']);
  });
});
