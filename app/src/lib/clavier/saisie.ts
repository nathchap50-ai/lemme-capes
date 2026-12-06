/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
/** Longueur maximale d'une formule : borne la charge du rendu sur une saisie collée. */
export const MAX_LATEX_LENGTH = 4000;

/** Commandes refusées : définitions de macros, liens, inclusions, HTML arbitraire. */
const FORBIDDEN_COMMANDS = new Set([
  'def',
  'gdef',
  'edef',
  'xdef',
  'let',
  'futurelet',
  'global',
  'long',
  'newcommand',
  'renewcommand',
  'providecommand',
  'newenvironment',
  'renewenvironment',
  'catcode',
  'input',
  'include',
  'includegraphics',
  'href',
  'url',
  'htmlClass',
  'htmlData',
  'htmlId',
  'htmlStyle',
  'html',
  'require',
  'class',
  'cssId',
  'style',
  'unicode',
  'mmlToken',
  'verb',
  'write',
  'immediate',
  'openout',
  'read'
]);

const TEXT_ESCAPES: Record<string, string> = {
  '\\': '\\backslash{}',
  '{': '\\{',
  '}': '\\}',
  $: '\\$',
  '%': '\\%',
  '&': '\\&',
  '#': '\\#',
  _: '\\_',
  '^': '\\hat{\\ }',
  '~': '\\sim{}'
};

/** Échappe une valeur pour l'afficher telle quelle : elle ne peut rien exécuter ni casser la formule. */
export function escapeLatexText(value: string): string {
  return value.replace(/[\\{}$%&#_^~]/g, (char) => TEXT_ESCAPES[char] ?? char);
}

export type FieldIssue =
  { code: 'unbalanced-open' } | { code: 'unbalanced-close' } | { code: 'forbidden'; command: string } | { code: 'too-long' };

export function fieldIssueMessage(issue: FieldIssue): string {
  switch (issue.code) {
    case 'unbalanced-open':
      return 'Une accolade « { » n’est pas refermée.';
    case 'unbalanced-close':
      return 'Une accolade « } » n’a pas d’ouverture.';
    case 'forbidden':
      return `La commande \\${issue.command} n’est pas autorisée.`;
    case 'too-long':
      return 'Cette expression est trop longue.';
  }
}

/** Contrôle structurel d'une expression LaTeX, indépendant du moteur de rendu. */
export function checkLatexStructure(latex: string): FieldIssue | null {
  if (latex.length > MAX_LATEX_LENGTH) return { code: 'too-long' };
  let depth = 0;
  for (let index = 0; index < latex.length; index += 1) {
    const char = latex[index];
    if (char === '\\') {
      const match = /^[a-zA-Z]+/.exec(latex.slice(index + 1));
      if (match) {
        if (FORBIDDEN_COMMANDS.has(match[0])) return { code: 'forbidden', command: match[0] };
        index += match[0].length;
      } else {
        // Caractère échappé (\{, \}, \%…) : il ne compte pas dans l'équilibrage.
        index += 1;
      }
    } else if (char === '{') {
      depth += 1;
    } else if (char === '}') {
      depth -= 1;
      if (depth < 0) return { code: 'unbalanced-close' };
    }
  }
  return depth > 0 ? { code: 'unbalanced-open' } : null;
}

const WORD_COMMANDS: Record<string, string> = {
  pi: '\\pi',
  infini: '\\infty',
  infinity: '\\infty',
  inf: '\\infty',
  alpha: '\\alpha',
  beta: '\\beta',
  gamma: '\\gamma',
  delta: '\\delta',
  epsilon: '\\varepsilon',
  theta: '\\theta',
  lambda: '\\lambda',
  mu: '\\mu',
  sigma: '\\sigma',
  omega: '\\omega',
  phi: '\\varphi',
  sin: '\\sin',
  cos: '\\cos',
  tan: '\\tan',
  ln: '\\ln',
  log: '\\log',
  exp: '\\exp',
  lim: '\\lim'
};

/**
 * Rend une saisie naturelle compatible LaTeX : `<=` donne ≤, `pi` donne π, `*` donne ×.
 * Les caractères qui changeraient la structure de la formule (% # $ &) sont échappés.
 */
export function normalizeMathInput(value: string): string {
  let output = '';
  let index = 0;
  while (index < value.length) {
    const rest = value.slice(index);
    const command = /^\\([a-zA-Z]+|.)/.exec(rest);
    if (command) {
      output += command[0];
      index += command[0].length;
      // Un argument d'environnement (\begin{cases}) ne doit pas être réécrit.
      const environment = /^\{[a-zA-Z*]+\}/.exec(value.slice(index));
      if ((command[1] === 'begin' || command[1] === 'end') && environment) {
        output += environment[0];
        index += environment[0].length;
      }
      continue;
    }
    const operator = /^(<=>|<->|=>|->|<=|>=|!=|<>|\+-|\*)/.exec(rest);
    if (operator) {
      output += OPERATORS[operator[0]];
      index += operator[0].length;
      continue;
    }
    const word = /^[a-zA-Z]+/.exec(rest);
    if (word) {
      const replacement = WORD_COMMANDS[word[0].toLowerCase()];
      output += replacement ? `${replacement} ` : word[0];
      index += word[0].length;
      continue;
    }
    const char = rest[0]!;
    output += '%#$'.includes(char) ? `\\${char}` : char;
    index += 1;
  }
  return output;
}

const OPERATORS: Record<string, string> = {
  '<=>': '\\Leftrightarrow ',
  '<->': '\\leftrightarrow ',
  '=>': '\\Rightarrow ',
  '->': '\\to ',
  '<=': '\\leq ',
  '>=': '\\geq ',
  '!=': '\\neq ',
  '<>': '\\neq ',
  '+-': '\\pm ',
  '*': '\\times '
};
