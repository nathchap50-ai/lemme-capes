import { describe, expect, it } from 'vitest';
import type { RythmeChemin } from '$lib/types';
import { phraseEcart, phraseRythme } from './rythme';

const r = (m: Partial<RythmeChemin> = {}): RythmeChemin => ({
  faites: 10,
  total: 60,
  prevuesParSemaine: 5,
  conseilleesParSemaine: 3.6,
  attendues: 12,
  ecart: -2,
  semainesRestantes: 14,
  finEstimee: '2027-02-26',
  ...m
});

describe('rythme du chemin', () => {
  it('conseille un nombre de séances par semaine, arrondi à la demi-séance, et la fin à ce rythme', () => {
    expect(phraseRythme(r())).toBe(
      'Rythme conseillé : 3,5 séances par semaine pour finir ce chemin avant les écrits. À ton rythme prévu (5 séances par semaine), tu le finis vers le 26 février.'
    );
    expect(phraseRythme(r({ conseilleesParSemaine: 0.2 }))).toMatch(/^Rythme conseillé : 0,5 séance par semaine/);
    expect(phraseRythme(r({ faites: 60 }))).toMatch(/^Chemin terminé/);
  });

  it('dit l’avance ou le retard sans en faire une faute', () => {
    expect(phraseEcart(r())).toBe('Tu as 2 séances de retard sur ton rythme prévu. Rien n’est perdu : le rythme conseillé en tient compte.'.replace('’', "'"));
    expect(phraseEcart(r({ ecart: 1 }))).toBe("Tu as 1 séance d'avance sur ton rythme prévu.");
    expect(phraseEcart(r({ ecart: 0 }))).toBe('Tu suis ton rythme prévu.');
    expect(phraseEcart(r({ attendues: 0, ecart: 0 }))).toBeUndefined();
    expect(phraseEcart(r({ ecart: -2 }))).not.toMatch(/!|manqu/);
  });
});
