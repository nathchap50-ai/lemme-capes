/*
 * Saisie naturelle du clavier mathématique de Lemme : ce que le candidat tape (`x <= pi`, `sqrt(2)`)
 * devient du LaTeX pour l'aperçu. La conversion des opérateurs et des mots vient de MathPalette (`saisie.ts`).
 */
import { normalizeMathInput } from './saisie';

/** `sqrt(…)` → `\sqrt{…}` (parenthèses équilibrées), pour un aperçu fidèle de la saisie naturelle. */
function racines(s: string): string {
  let res = '';
  let i = 0;
  while (i < s.length) {
    const m = /^sqrt\s*\(/.exec(s.slice(i));
    if (m && s[i - 1] !== '\\') {
      let j = i + m[0].length;
      let niveau = 1;
      while (j < s.length && niveau > 0) {
        if (s[j] === '(') niveau++;
        else if (s[j] === ')') niveau--;
        j++;
      }
      if (niveau === 0) {
        res += `\\sqrt{${racines(s.slice(i + m[0].length, j - 1))}}`;
        i = j;
        continue;
      }
    }
    res += s[i];
    i++;
  }
  return res;
}

/** LaTeX d'une saisie naturelle (`<=` → `\leq`, `pi` → `\pi`, `sqrt(2)` → `\sqrt{2}`). */
export function versLatex(saisie: string): string {
  return normalizeMathInput(racines(saisie)).replace(/\s+/g, ' ').trim();
}
