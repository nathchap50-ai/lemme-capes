import { describe, expect, it } from 'vitest';
import { nomDossier, rappelSauvegarde } from './copies';

describe('rappel de sauvegarde', () => {
  it('ne dit rien avant le premier jour de travail, ni avec un dossier externe', () => {
    expect(rappelSauvegarde(undefined, '2027-01-20', undefined)).toBe(false);
    expect(rappelSauvegarde({ dossierExterne: '/x' }, '2027-03-01', '2027-01-01')).toBe(false);
  });

  it('rappelle quatorze jours après le début, ou après la dernière sauvegarde mise à l’abri', () => {
    expect(rappelSauvegarde(undefined, '2027-01-14', '2027-01-01')).toBe(false);
    expect(rappelSauvegarde(undefined, '2027-01-15', '2027-01-01')).toBe(true);
    expect(rappelSauvegarde({ derniereHorsOrdinateur: '2027-01-10T09:00:00Z' }, '2027-01-20', '2027-01-01')).toBe(false);
    expect(rappelSauvegarde({ derniereHorsOrdinateur: '2027-01-10T09:00:00Z' }, '2027-01-24', '2027-01-01')).toBe(true);
  });
});

describe('nom du dossier choisi', () => {
  it('garde le dernier élément du chemin, sous Mac comme sous Windows', () => {
    expect(nomDossier('/Users/c/Library/Mobile Documents/com~apple~CloudDocs/CAPES')).toBe('CAPES');
    expect(nomDossier('C:\\Users\\c\\OneDrive\\Lemme\\')).toBe('Lemme');
  });
});
