/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

interface GreekLetter {
  key: string;
  name: string;
  lower?: [string, string];
  upper?: [string, string];
  note?: string;
  aliases?: string[];
}

// [caractère Unicode, LaTeX]. Les majuscules identiques à une lettre latine (A, B…)
// utilisent le caractère grec et une lettre droite en LaTeX.
const LETTERS: GreekLetter[] = [
  {
    key: 'alpha',
    name: 'Alpha',
    lower: ['α', '\\alpha'],
    upper: ['Α', '\\mathrm{A}']
  },
  {
    key: 'beta',
    name: 'Bêta',
    lower: ['β', '\\beta'],
    upper: ['Β', '\\mathrm{B}'],
    aliases: ['beta']
  },
  {
    key: 'gamma',
    name: 'Gamma',
    lower: ['γ', '\\gamma'],
    upper: ['Γ', '\\Gamma']
  },
  {
    key: 'delta',
    name: 'Delta',
    lower: ['δ', '\\delta'],
    upper: ['Δ', '\\Delta'],
    note: 'Le discriminant s’écrit Δ.',
    aliases: ['discriminant', 'variation']
  },
  {
    key: 'epsilon',
    name: 'Epsilon',
    lower: ['ε', '\\varepsilon'],
    upper: ['Ε', '\\mathrm{E}']
  },
  {
    key: 'zeta',
    name: 'Zêta',
    lower: ['ζ', '\\zeta'],
    upper: ['Ζ', '\\mathrm{Z}'],
    aliases: ['zeta']
  },
  {
    key: 'eta',
    name: 'Êta',
    lower: ['η', '\\eta'],
    upper: ['Η', '\\mathrm{H}'],
    aliases: ['eta']
  },
  {
    key: 'theta',
    name: 'Thêta',
    lower: ['θ', '\\theta'],
    upper: ['Θ', '\\Theta'],
    aliases: ['theta', 'angle']
  },
  {
    key: 'iota',
    name: 'Iota',
    lower: ['ι', '\\iota'],
    upper: ['Ι', '\\mathrm{I}']
  },
  {
    key: 'kappa',
    name: 'Kappa',
    lower: ['κ', '\\kappa'],
    upper: ['Κ', '\\mathrm{K}']
  },
  {
    key: 'lambda',
    name: 'Lambda',
    lower: ['λ', '\\lambda'],
    upper: ['Λ', '\\Lambda'],
    aliases: ['longueur d onde']
  },
  {
    key: 'mu',
    name: 'Mu',
    lower: ['μ', '\\mu'],
    upper: ['Μ', '\\mathrm{M}'],
    aliases: ['mi', 'micro', 'moyenne']
  },
  {
    key: 'nu',
    name: 'Nu',
    lower: ['ν', '\\nu'],
    upper: ['Ν', '\\mathrm{N}'],
    aliases: ['ni', 'frequence']
  },
  { key: 'xi', name: 'Xi', lower: ['ξ', '\\xi'], upper: ['Ξ', '\\Xi'] },
  {
    key: 'omicron',
    name: 'Omicron',
    lower: ['ο', 'o'],
    upper: ['Ο', '\\mathrm{O}']
  },
  {
    key: 'pi',
    name: 'Pi',
    lower: ['π', '\\pi'],
    upper: ['Π', '\\Pi'],
    note: 'π ≈ 3,14159.',
    aliases: ['3 14', 'cercle']
  },
  {
    key: 'rho',
    name: 'Rhô',
    lower: ['ρ', '\\rho'],
    upper: ['Ρ', '\\mathrm{P}'],
    aliases: ['rho', 'masse volumique']
  },
  {
    key: 'sigma',
    name: 'Sigma',
    lower: ['σ', '\\sigma'],
    upper: ['Σ', '\\Sigma'],
    aliases: ['ecart type', 'somme']
  },
  {
    key: 'tau',
    name: 'Tau',
    lower: ['τ', '\\tau'],
    upper: ['Τ', '\\mathrm{T}']
  },
  {
    key: 'upsilon',
    name: 'Upsilon',
    lower: ['υ', '\\upsilon'],
    upper: ['Υ', '\\Upsilon']
  },
  {
    key: 'phi',
    name: 'Phi',
    lower: ['φ', '\\varphi'],
    upper: ['Φ', '\\Phi'],
    aliases: ['nombre d or', 'fi']
  },
  {
    key: 'chi',
    name: 'Chi',
    lower: ['χ', '\\chi'],
    upper: ['Χ', '\\mathrm{X}'],
    aliases: ['khi', 'khi deux']
  },
  { key: 'psi', name: 'Psi', lower: ['ψ', '\\psi'], upper: ['Ψ', '\\Psi'] },
  {
    key: 'omega',
    name: 'Oméga',
    lower: ['ω', '\\omega'],
    upper: ['Ω', '\\Omega'],
    aliases: ['omega', 'ohm', 'univers']
  }
];

const VARIANTS: CatalogEntry[] = [
  {
    key: 'var-epsilon',
    name: 'Epsilon lunaire',
    char: 'ϵ',
    latex: '\\epsilon',
    base: 'epsilon'
  },
  {
    key: 'var-theta',
    name: 'Thêta (variante)',
    char: 'ϑ',
    latex: '\\vartheta',
    base: 'theta'
  },
  { key: 'var-phi', name: 'Phi droit', char: 'ϕ', latex: '\\phi', base: 'phi' },
  {
    key: 'var-rho',
    name: 'Rhô (variante)',
    char: 'ϱ',
    latex: '\\varrho',
    base: 'rho'
  },
  {
    key: 'var-sigma',
    name: 'Sigma final',
    char: 'ς',
    latex: '\\varsigma',
    base: 'sigma'
  },
  {
    key: 'var-pi',
    name: 'Pi (variante)',
    char: 'ϖ',
    latex: '\\varpi',
    base: 'pi'
  },
  {
    key: 'var-kappa',
    name: 'Kappa (variante)',
    char: 'ϰ',
    latex: '\\varkappa',
    base: 'kappa'
  }
].map(({ key, name, char, latex, base }) => ({
  id: `greek.${key}`,
  name,
  description: `Variante d’écriture de la lettre ${base}.`,
  category: 'greek' as const,
  subcategory: 'Variantes',
  keywords: [base, 'variante', 'grec', 'lettre grecque'],
  synonyms: [`${base} variante`],
  unicode: char,
  latex
}));

function entry(letter: GreekLetter, kind: 'lower' | 'upper', [char, latex]: [string, string]): CatalogEntry {
  const lower = kind === 'lower';
  return {
    id: `greek.${letter.key}-${kind}`,
    name: `${letter.name} ${lower ? 'minuscule' : 'majuscule'}`,
    description: letter.note ?? `Lettre grecque ${letter.name.toLowerCase()} en ${lower ? 'minuscule' : 'majuscule'}.`,
    category: 'greek',
    subcategory: lower ? 'Minuscules' : 'Majuscules',
    keywords: [letter.key, letter.name.toLowerCase(), 'grec', 'lettre grecque', ...(letter.aliases ?? [])],
    synonyms: [`${letter.key} ${lower ? 'minuscule' : 'majuscule'}`, ...(lower ? [letter.key] : [])],
    unicode: char,
    latex
  };
}

export const greek: CatalogEntry[] = [
  ...LETTERS.flatMap((letter) => (letter.lower ? [entry(letter, 'lower', letter.lower)] : [])),
  ...LETTERS.flatMap((letter) => (letter.upper ? [entry(letter, 'upper', letter.upper)] : [])),
  ...VARIANTS
];
