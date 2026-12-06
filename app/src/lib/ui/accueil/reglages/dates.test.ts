import { describe, expect, it } from 'vitest';
import { ajouterPlage, regrouper, retirerPlage } from './dates';

describe('dates bloquées', () => {
  it('ajoute une plage, dans un ordre ou dans l’autre, sans doublon', () => {
    expect(ajouterPlage(['2026-12-24'], '2026-12-26', '2026-12-23')).toEqual(['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26']);
    expect(ajouterPlage([], '2027-01-01')).toEqual(['2027-01-01']);
  });

  it('regroupe les jours consécutifs, y compris d’une année sur l’autre', () => {
    expect(regrouper(['2027-01-01', '2026-12-31', '2026-12-30', '2027-01-05'])).toEqual([
      { debut: '2026-12-30', fin: '2027-01-01' },
      { debut: '2027-01-05', fin: '2027-01-05' }
    ]);
  });

  it('retire une plage entière', () => {
    expect(retirerPlage(['2026-12-30', '2026-12-31', '2027-01-05'], { debut: '2026-12-30', fin: '2026-12-31' })).toEqual(['2027-01-05']);
  });
});
