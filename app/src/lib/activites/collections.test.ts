import { describe, expect, it } from 'vitest';
import { comparerSaisie } from './expression';
import { lireCollection } from './collections';

describe('réponses composées', () => {
  it('reconnaît un couple, quel que soit le séparateur', () => {
    for (const s of ['(1,2)', '(1;2)', '(1 ; 2)', '( 1, 2 )', '(2/2, 4/2)']) expect(comparerSaisie(s, '(1\\,;\\,2)')).toBe('juste');
    expect(comparerSaisie('(2,1)', '(1\\,;\\,2)')).toBe('faux');
    expect(comparerSaisie('(1,5;2)', '(1{,}5\\,;\\,2)')).toBe('juste');
    expect(comparerSaisie('(7/2, -1)', '\\left(\\frac{7}{2}\\,;\\,-1\\right)')).toBe('juste');
    expect(comparerSaisie('(2sqrt(2); sqrt(2); 2)', '(2\\sqrt{2}\\,;\\,\\sqrt{2}\\,;\\,2)')).toBe('juste');
  });

  it('compare un ensemble sans tenir compte de l’ordre', () => {
    expect(comparerSaisie('{5, 1}', '\\{1, 5\\}')).toBe('juste');
    expect(comparerSaisie('{1, 4}', '\\{1, 5\\}')).toBe('faux');
    expect(comparerSaisie('{-4;4}', 'm\\in\\{-4\\,;\\,4\\}')).toBe('juste');
    expect(comparerSaisie('{1}', '\\{1, 5\\}')).toBe('indetermine');
  });

  it('tient compte des crochets d’un intervalle', () => {
    expect(comparerSaisie('[-1, 3]', '[-1, 3]')).toBe('juste');
    expect(comparerSaisie(']-1, 3]', '[-1, 3]')).toBe('faux');
    expect(comparerSaisie('[0, ln(2)]', '[0, \\ln 2]')).toBe('juste');
    expect(comparerSaisie(']-2;2[', 'm \\in \\,]-2, 2[')).toBe('juste');
    expect(comparerSaisie(']-inf; 1]', ']-\\infty, 1]')).toBe('juste');
  });

  it('laisse de côté ce qui n’est pas une réponse composée', () => {
    expect(lireCollection('(x+1)')).toBeNull();
    expect(lireCollection('(e-1)(e+1)')).toBeNull();
    expect(lireCollection(']-\\infty, 1[ \\cup [2, 3]')).toBeNull();
    expect(comparerSaisie('(x+1)^2', 'x^2+2x+1')).toBe('juste');
  });
});
