/**
 * Réponses composées : couples et n-uplets `(1 ; 2)`, ensembles `{1 ; 5}`, intervalles `]0 ; 1]`.
 * Chaque composante est comparée comme une expression ; l'ordre compte, sauf pour un ensemble.
 */
import type { Verdict } from './expression';

export type Collection = { genre: 'uplet' | 'ensemble' | 'intervalle'; ouvrant: string; fermant: string; elements: string[] };

const INFINI = /^([+-]?)(?:\\infty|∞|inf|infini|oo)$/;

function nettoyer(s: string): string {
  return s
    .trim()
    .replace(/^\$+|\$+$/g, '')
    .replace(/\\(?:left|right|bigl?|bigr?|Bigl?|Bigr?)(?![a-zA-Z])/g, '')
    .replace(/\\(?:lbrace|\{)/g, '{')
    .replace(/\\(?:rbrace|\})/g, '}')
    .replace(/\\(?:lbrack)/g, '[')
    .replace(/\\(?:rbrack)/g, ']')
    .replace(/\\(?:[,;:! ]|quad|qquad)/g, ' ')
    .replace(/\{,\}/g, '.')
    .replace(/[−–]/g, '-')
    .trim();
}

/** Découpe au premier niveau (hors parenthèses et accolades) selon `sep`. */
function decouperNiveau(s: string, sep: string): string[] {
  const res: string[] = [];
  let prof = 0;
  let debut = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(' || c === '{') prof++;
    else if (c === ')' || c === '}') prof--;
    else if (c === sep && prof === 0) {
      res.push(s.slice(debut, i));
      debut = i + 1;
    }
  }
  res.push(s.slice(debut));
  return res.map((x) => x.trim());
}

/** Le groupe ouvert au premier caractère se ferme-t-il au dernier ? */
function groupeEntier(s: string): boolean {
  let prof = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(' || s[i] === '{') prof++;
    else if (s[i] === ')' || s[i] === '}') {
      prof--;
      if (prof === 0 && i < s.length - 1) return false;
    }
  }
  return prof === 0;
}

/** Lit une réponse composée, ou `null` si ce n'en est pas une (préfixe `S =`, `x ∈`, `H` toléré). */
export function lireCollection(source: string, virguleDecimale = false): Collection | null {
  let s = nettoyer(source);
  s = s.replace(/^[A-Za-z](?:_\{?\w+\}?)?\s*(?:=|\\in|∈)\s*/, '').replace(/^[A-Z](?=\s*\()/, '').trim();
  if (s.length < 3) return null;
  const o = s[0];
  const f = s[s.length - 1];
  let genre: Collection['genre'];
  if (o === '(' && f === ')') genre = 'uplet';
  else if (o === '{' && f === '}') genre = 'ensemble';
  else if ('[]'.includes(o) && '[]'.includes(f)) genre = 'intervalle';
  else return null;
  const interieur = s.slice(1, -1).trim();
  if (genre !== 'intervalle' && !groupeEntier(s)) return null;
  if (genre === 'intervalle' && /[[\]]/.test(interieur)) return null;
  // Séparateur : le point-virgule s'il y en a un, sinon la virgule (sauf, sur demande, entre deux chiffres collés : « 1,5 »).
  const elements = interieur.includes(';')
    ? decouperNiveau(interieur, ';')
    : decouperNiveau(virguleDecimale ? interieur.replace(/(\d),(\d)/g, '$1.$2') : interieur, ',');
  if (elements.some((e) => !e)) return null;
  if (genre === 'uplet' && elements.length < 2) return null;
  if (genre === 'intervalle' && elements.length !== 2) return null;
  return { genre, ouvrant: o, fermant: f, elements };
}

function comparerElement(a: string, b: string, comparer: (x: string, y: string) => Verdict): Verdict {
  const ia = INFINI.exec(a.replace(/\s+/g, ''));
  const ib = INFINI.exec(b.replace(/\s+/g, ''));
  if (ia || ib) return ia && ib && (ia[1] === '-') === (ib[1] === '-') ? 'juste' : ia && ib ? 'faux' : 'indetermine';
  return comparer(a, b);
}

/**
 * Compare deux réponses composées. `null` si la réponse attendue n'en est pas une ;
 * `indetermine` si la saisie n'a pas la même forme ou ne se lit pas.
 */
export function comparerCollections(saisie: string, attendue: string, comparer: (x: string, y: string) => Verdict): Verdict | null {
  const b = lireCollection(attendue);
  if (!b) return null;
  let a = lireCollection(saisie);
  if (a && a.elements.length !== b.elements.length) a = lireCollection(saisie, true) ?? a;
  if (!a || a.genre !== b.genre || a.elements.length !== b.elements.length) return 'indetermine';

  if (b.genre === 'ensemble') {
    const libres = [...a.elements];
    let incertain = false;
    for (const e of b.elements) {
      const i = libres.findIndex((x) => comparerElement(x, e, comparer) === 'juste');
      if (i >= 0) libres.splice(i, 1);
      else if (libres.some((x) => comparerElement(x, e, comparer) === 'indetermine')) incertain = true;
      else return 'faux';
    }
    return incertain ? 'indetermine' : 'juste';
  }

  let incertain = false;
  for (let i = 0; i < b.elements.length; i++) {
    const v = comparerElement(a.elements[i], b.elements[i], comparer);
    if (v === 'faux') return 'faux';
    if (v === 'indetermine') incertain = true;
  }
  if (incertain) return 'indetermine';
  if (b.genre === 'intervalle' && (a.ouvrant !== b.ouvrant || a.fermant !== b.fermant)) return 'faux';
  return 'juste';
}
