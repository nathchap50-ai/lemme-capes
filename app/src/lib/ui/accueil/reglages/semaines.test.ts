import { describe, expect, it } from 'vitest';
import { fixerCharge, prochainesSemaines } from './semaines';

describe('semaines allégées', () => {
  it('liste les lundis à venir, semaine en cours comprise, jusqu’à une date', () => {
    expect(prochainesSemaines('2026-12-09', 3)).toEqual(['2026-12-07', '2026-12-14', '2026-12-21']);
    expect(prochainesSemaines('2027-03-03', 5, '2027-03-15')).toEqual(['2027-03-01', '2027-03-08', '2027-03-15']);
  });

  it('ne garde que les semaines allégées', () => {
    const a = fixerCharge({}, '2026-12-14', 0.5);
    expect(a).toEqual({ '2026-12-14': 0.5 });
    expect(fixerCharge(a, '2026-12-14', 1)).toEqual({});
  });
});
