/**
 * Comparaison tolérante de deux expressions mathématiques (réponse saisie / réponse attendue).
 *
 * On lit un sous-ensemble de LaTeX et de notation courante (`3x^2`, `\frac{1}{2}`, `sqrt(2)`, `1,5`, `\ln x`…),
 * puis on évalue les deux expressions en plusieurs points : si elles coïncident partout, elles sont équivalentes.
 * Quand l'une des deux n'est pas lisible (ensemble, intervalle, texte), le verdict est `indetermine` :
 * l'interface demande alors au candidat de comparer lui-même avec le corrigé.
 */

import { versLatex } from '$lib/clavier/naturel';
import { comparerCollections } from './collections';

export type Verdict = 'juste' | 'faux' | 'indetermine';

type Env = Record<string, number>;
type Noeud = (env: Env) => number;

interface Lecture {
  eval: Noeud;
  variables: Set<string>;
}

const FONCTIONS: Record<string, (x: number) => number> = {
  ln: Math.log,
  log: Math.log10,
  exp: Math.exp,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  arctan: Math.atan,
  arcsin: Math.asin,
  arccos: Math.acos,
  sh: Math.sinh,
  ch: Math.cosh,
  th: Math.tanh,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh
};

const GRECQUES = ['alpha', 'beta', 'theta', 'lambda', 'mu', 'omega', 'varphi', 'phi', 'sigma', 'tau'];

/** Commandes LaTeX comprises, les plus longues d'abord. */
const COMMANDES = [...Object.keys(FONCTIONS), 'frac', 'pi', ...GRECQUES].sort((a, b) => b.length - a.length);

/** Met la saisie sous une forme régulière avant la lecture. */
export function normaliser(source: string): string {
  let s = source.trim();
  s = s.replace(/^\$+|\$+$/g, '');
  // Garde la partie après le dernier « = » si la gauche est un nom (`f'(x) = …`, `y = …`).
  const parts = s.split(/(?<![<>!])=(?!=)/);
  if (parts.length > 1) s = parts.at(-1)!;
  s = s
    .replace(/\\(left|right|displaystyle|bigl?|bigr?|Bigl?|Bigr?)\b/g, '')
    .replace(/\\[,;:! ]/g, '')
    .replace(/\\(?:d|t)frac/g, '\\frac')
    .replace(/\\(?:cdot|times)/g, '*')
    .replace(/\\div/g, '/')
    .replace(/\\mathrm\{e\}|\\text\{e\}/g, 'e')
    .replace(/\\(?:mathrm|operatorname|text)\{([a-z]+)\}/g, '\\$1')
    .replace(/[−–]/g, '-')
    .replace(/×|·/g, '*')
    .replace(/÷/g, '/')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/π/g, '\\pi')
    .replace(/√/g, '\\sqrt')
    .replace(/\{,\}/g, '.')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/\s+/g, '');
  return s;
}

type Jeton =
  | { t: 'nombre'; v: number }
  | { t: 'nom'; v: string } // variable d'une lettre ou commande (`\frac`, `ln`…)
  | { t: 'op'; v: string };

function decouper(s: string): Jeton[] | null {
  const res: Jeton[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      const m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(i))!;
      res.push({ t: 'nombre', v: Number(m[0]) });
      i += m[0].length;
    } else if (c === '\\') {
      const m = /^\\([a-zA-Z]+)/.exec(s.slice(i));
      if (!m) return null;
      // Les espaces ont été retirés : `\ln x` est devenu `\lnx`. On garde la plus longue commande connue.
      const nom = COMMANDES.includes(m[1]) ? m[1] : (COMMANDES.find((c) => m[1].startsWith(c)) ?? m[1]);
      res.push({ t: 'nom', v: nom });
      i += nom.length + 1;
    } else if (/[a-zA-Z]/.test(c)) {
      // Noms de fonction écrits sans barre oblique (`sqrt`, `ln`, `pi`…), sinon une lettre = une variable.
      const mot = /^[a-zA-Z]+/.exec(s.slice(i))![0];
      const connu = Object.keys(FONCTIONS)
        .concat(['pi', 'frac'])
        .sort((a, b) => b.length - a.length)
        .find((f) => mot.startsWith(f));
      if (connu) {
        res.push({ t: 'nom', v: connu });
        i += connu.length;
      } else {
        res.push({ t: 'nom', v: c });
        i += 1;
      }
    } else if ("+-*/^()[]{}!'".includes(c)) {
      res.push({ t: 'op', v: c });
      i += 1;
    } else {
      return null;
    }
  }
  return res;
}

class Lecteur {
  private i = 0;
  readonly variables = new Set<string>();
  constructor(private jetons: Jeton[]) {}

  private voir(): Jeton | undefined {
    return this.jetons[this.i];
  }
  private estOp(v: string): boolean {
    const j = this.voir();
    return !!j && j.t === 'op' && j.v === v;
  }
  private attendre(v: string) {
    if (!this.estOp(v)) throw new Error(`« ${v} » attendu`);
    this.i++;
  }

  lire(): Noeud {
    const n = this.somme();
    if (this.i < this.jetons.length) throw new Error('reste');
    return n;
  }

  private somme(): Noeud {
    let g = this.produit();
    while (this.estOp('+') || this.estOp('-')) {
      const op = (this.jetons[this.i++] as { v: string }).v;
      const d = this.produit();
      const a = g;
      g = op === '+' ? (e) => a(e) + d(e) : (e) => a(e) - d(e);
    }
    return g;
  }

  /** Le jeton suivant peut-il commencer un facteur (multiplication implicite : `2x`, `3(x+1)`) ? */
  private debutFacteur(): boolean {
    const j = this.voir();
    if (!j) return false;
    if (j.t === 'nombre' || j.t === 'nom') return true;
    return j.t === 'op' && (j.v === '(' || j.v === '{');
  }

  private produit(): Noeud {
    let g = this.unaire();
    for (;;) {
      if (this.estOp('*') || this.estOp('/')) {
        const op = (this.jetons[this.i++] as { v: string }).v;
        const d = this.unaire();
        const a = g;
        g = op === '*' ? (e) => a(e) * d(e) : (e) => a(e) / d(e);
      } else if (this.debutFacteur()) {
        const d = this.puissance();
        const a = g;
        g = (e) => a(e) * d(e);
      } else break;
    }
    return g;
  }

  private unaire(): Noeud {
    if (this.estOp('-')) {
      this.i++;
      const n = this.unaire();
      return (e) => -n(e);
    }
    if (this.estOp('+')) {
      this.i++;
      return this.unaire();
    }
    return this.puissance();
  }

  private exposant(): Noeud {
    if (this.estOp('{')) return this.groupe('{', '}');
    if (this.estOp('-')) {
      this.i++;
      const n = this.exposant();
      return (e) => -n(e);
    }
    return this.postfixe();
  }

  private puissance(): Noeud {
    const base = this.postfixe();
    if (this.estOp('^')) {
      this.i++;
      const ex = this.exposant();
      return (e) => Math.pow(base(e), ex(e));
    }
    return base;
  }

  private postfixe(): Noeud {
    let n = this.primaire();
    while (this.estOp('!')) {
      this.i++;
      const a = n;
      n = (e) => factorielle(a(e));
    }
    return n;
  }

  private groupe(ouvre: string, ferme: string): Noeud {
    this.attendre(ouvre);
    const n = this.somme();
    this.attendre(ferme);
    return n;
  }

  /** Argument d'une fonction : groupe entre parenthèses ou accolades, sinon un facteur (`\ln x`, `\sin 2x`). */
  private argument(): Noeud {
    if (this.estOp('(')) return this.groupe('(', ')');
    if (this.estOp('{')) return this.groupe('{', '}');
    // `\sin 2x` : on prend le facteur et ses multiplications implicites, sans les + et -.
    let g = this.puissance();
    while (this.debutFacteur() && this.voir()?.t !== 'nom') {
      const d = this.puissance();
      const a = g;
      g = (e) => a(e) * d(e);
    }
    while (this.voir()?.t === 'nom' && /^[a-zA-Z]$/.test((this.voir() as { v: string }).v)) {
      const d = this.puissance();
      const a = g;
      g = (e) => a(e) * d(e);
    }
    return g;
  }

  private primaire(): Noeud {
    const j = this.voir();
    if (!j) throw new Error('fin inattendue');
    if (j.t === 'nombre') {
      this.i++;
      return () => j.v;
    }
    if (j.t === 'op') {
      if (j.v === '(') return this.groupe('(', ')');
      if (j.v === '{') return this.groupe('{', '}');
      throw new Error(`symbole inattendu ${j.v}`);
    }
    this.i++;
    const nom = j.v;
    if (nom === 'frac') {
      const a = this.groupe('{', '}');
      const b = this.groupe('{', '}');
      return (e) => a(e) / b(e);
    }
    if (nom === 'sqrt') {
      let indice: Noeud | null = null;
      if (this.estOp('[')) indice = this.groupe('[', ']');
      const a = this.argument();
      return indice ? (e) => Math.pow(a(e), 1 / indice!(e)) : (e) => Math.sqrt(a(e));
    }
    if (nom === 'pi') return () => Math.PI;
    if (nom === 'e') return () => Math.E;
    const f = FONCTIONS[nom];
    if (f) {
      // `\sin^2 x` = (sin x)^2
      let ex: Noeud | null = null;
      if (this.estOp('^')) {
        this.i++;
        ex = this.exposant();
      }
      const a = this.argument();
      return ex ? (e) => Math.pow(f(a(e)), ex!(e)) : (e) => f(a(e));
    }
    if (/^[a-zA-Z]$/.test(nom) || GRECQUES.includes(nom)) {
      this.variables.add(nom);
      // Dérivées écrites `f'` : non gérées.
      if (this.estOp("'")) throw new Error('prime');
      return (e) => e[nom];
    }
    throw new Error(`commande inconnue \\${nom}`);
  }
}

function factorielle(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

/** Lit une expression ; `null` si elle n'est pas dans le sous-ensemble compris. */
export function lireExpression(source: string): Lecture | null {
  const s = normaliser(source);
  if (!s) return null;
  const jetons = decouper(s);
  if (!jetons) return null;
  try {
    const l = new Lecteur(jetons);
    const n = l.lire();
    return { eval: n, variables: l.variables };
  } catch {
    return null;
  }
}

const POINTS = [0.37, 0.81, 1.23, 1.68, 2.29, 2.94, 0.52];

function proches(a: number, b: number): boolean {
  if (a === b) return true;
  const ecart = Math.abs(a - b);
  return ecart <= 1e-9 || ecart <= 1e-7 * Math.max(Math.abs(a), Math.abs(b));
}

/**
 * Compare la réponse saisie à la réponse attendue.
 * - `juste` : mêmes valeurs en tous les points d'essai valides (au moins trois) ;
 * - `faux` : une différence nette en un point valide ;
 * - `indetermine` : une des expressions n'est pas lisible, ou trop peu de points évaluables.
 */
export function comparerExpressions(saisie: string, attendue: string): Verdict {
  const a = lireExpression(saisie);
  const b = lireExpression(attendue);
  if (!a || !b) return 'indetermine';
  const vars = [...new Set([...a.variables, ...b.variables])].sort();
  const essais = vars.length === 0 ? 1 : POINTS.length;
  let valides = 0;
  for (let k = 0; k < essais; k++) {
    const env: Env = {};
    vars.forEach((v, i) => (env[v] = POINTS[(k + 2 * i) % POINTS.length] + i * 0.11));
    const va = a.eval(env);
    const vb = b.eval(env);
    if (!Number.isFinite(va) || !Number.isFinite(vb)) continue;
    if (!proches(va, vb)) return 'faux';
    valides++;
  }
  if (vars.length === 0) return valides === 1 ? 'juste' : 'indetermine';
  return valides >= 3 ? 'juste' : 'indetermine';
}

/**
 * Compare une saisie du clavier mathématique (texte naturel, LaTeX inséré, ou un mélange des deux)
 * à la réponse attendue : on lit la saisie telle quelle, puis sa traduction en LaTeX si elle n'est pas lisible.
 */
export function comparerSaisie(saisie: string, attendue: string): Verdict {
  const composee = comparerCollections(saisie, attendue, (x, y) => {
    const v = comparerExpressions(x, y);
    return v === 'indetermine' ? comparerExpressions(versLatex(x), y) : v;
  });
  if (composee) return composee;
  const brut = comparerExpressions(saisie, attendue);
  return brut === 'indetermine' ? comparerExpressions(versLatex(saisie), attendue) : brut;
}
