import { describe, expect, it } from 'vitest';
import { lireSauvegarde, preparerSauvegarde } from './sauvegarde';

describe('sauvegarde', () => {
  const donnees = { reglages: { courant: { concours: 'p' } }, tentatives: { t1: { id: 't1' } } };

  it('relit ce qu’elle a écrit', () => {
    const texte = preparerSauvegarde(donnees, '2026-12-05T10:00:00Z');
    expect(lireSauvegarde(texte)).toEqual(donnees);
  });

  it('refuse un fichier illisible ou étranger', () => {
    expect(() => lireSauvegarde('pas du json')).toThrow(/illisible/);
    expect(() => lireSauvegarde('{"a":1}')).toThrow(/pas une sauvegarde/);
  });

  it('refuse une version plus récente ou une sauvegarde sans réglages', () => {
    expect(() => lireSauvegarde(JSON.stringify({ application: 'lemme', version: 2, donnees }))).toThrow(/plus récente/);
    expect(() => lireSauvegarde(JSON.stringify({ application: 'lemme', version: 1, donnees: { tentatives: {} } }))).toThrow(/réglages/);
  });
});
