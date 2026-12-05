import { describe, expect, it } from 'vitest';
import { datesEcrits, sousTitreJalon } from './textesJalon';
import type { Jalon } from './route';

describe('textes des jalons', () => {
  it('écrit les dates des écrits sans répéter le mois', () => {
    expect(datesEcrits('2027-03-16', '2027-03-17')).toBe('mar. 16 et mer. 17 mars');
    expect(datesEcrits('2027-03-16', '2027-03-16')).toBe('mar. 16 mars');
  });

  it('annonce une étape à venir avec sa date courte', () => {
    const j: Jalon = {
      id: 'e',
      type: 'etape',
      titre: 'Suites',
      statut: 'a-venir',
      x: 0,
      y: 0,
      cote: 'droite',
      etape: { id: 'e', numero: 4, titre: 'Suites', domaine: 'analyse', notions: [], debut: '2026-12-14', fin: '2026-12-18', statut: 'a-venir', seances: [] }
    };
    expect(sousTitreJalon(j, '2027-03-16', '2027-03-17')).toBe('étape 4 · dès le 14 déc.');
  });
});
