import { describe, expect, it } from 'vitest';
import { analyserParole, formatInstant, resumeAnalyse } from './audio';

/** `voix` : suite de segments [parle ?, secondes], échantillonnée tous les 0,1 s. */
function niveaux(segments: [boolean, number][]): number[] {
  return segments.flatMap(([parle, s]) => Array.from({ length: Math.round(s * 10) }, () => (parle ? 0.2 : 0.001)));
}

describe("analyse d'un enregistrement d'oral", () => {
  it('mesure le temps de parole et repère les blancs au milieu, pas au début ni à la fin', () => {
    const a = analyserParole(niveaux([[false, 3], [true, 60], [false, 6], [true, 30], [false, 2], [true, 10], [false, 8]]));
    expect(a.parole).toBe(100);
    expect(a.blancs).toEqual([{ debut: 63, duree: 6 }]);
  });

  it('reste muet sur un enregistrement silencieux ou vide', () => {
    expect(analyserParole([])).toEqual({ parole: 0, blancs: [] });
    expect(analyserParole(niveaux([[false, 5]])).parole).toBe(0);
  });

  it('s’adapte à une voix faible (micro éloigné)', () => {
    const faible = niveaux([[true, 20], [false, 5], [true, 20]]).map((n) => n / 10);
    expect(analyserParole(faible).blancs).toHaveLength(1);
  });

  it('résume en langage courant', () => {
    expect(formatInstant(45)).toBe('45 s');
    expect(formatInstant(125)).toBe('2 min 05');
    expect(resumeAnalyse(600, { parole: 540, blancs: [{ debut: 134, duree: 5 }] })).toBe(
      '10 min 00 au total, dont 9 min 00 de parole · 1 blanc de plus de 4 s (à 2 min 14)'
    );
    expect(resumeAnalyse(90, undefined)).toBe('1 min 30');
  });
});
