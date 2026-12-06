/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import katex from 'katex';
import { checkLatexStructure, fieldIssueMessage } from '$lib/clavier/saisie';

export type RenderResult = { ok: true; html: string } | { ok: false; error: string };

const OPTIONS = {
  throwOnError: true,
  strict: 'ignore',
  trust: false,
  maxSize: 30,
  maxExpand: 500
} as const;

const cache = new Map<string, RenderResult>();
const CACHE_LIMIT = 800;

/** Traduit les erreurs courantes de KaTeX pour l'utilisateur. */
export function translateKatexError(message: string): string {
  const undefinedCommand = /Undefined control sequence: (\\\S+)/.exec(message);
  if (undefinedCommand) return `Commande inconnue : ${undefinedCommand[1]}.`;
  if (/Expected '\}'/.test(message)) return 'Une accolade n’est pas refermée.';
  if (/Unexpected end of input|got 'EOF'|Expected group after/.test(message)) return 'L’expression est incomplète.';
  if (/Double superscript|Double subscript/.test(message)) return 'Un exposant ou un indice est écrit deux fois de suite.';
  if (/Missing \\right|Expected '\\right'|\\left/.test(message)) return 'Un délimiteur \\left ou \\right n’a pas sa paire.';
  if (/No such environment/.test(message)) return 'Cet environnement n’existe pas.';
  if (/Extra \}|Mismatched|Unexpected '\}'/.test(message)) return 'Les accolades ne sont pas équilibrées.';
  return 'Cette expression n’a pas pu être interprétée.';
}

function run(latex: string, output: 'htmlAndMathml' | 'mathml', displayMode: boolean): RenderResult {
  const issue = checkLatexStructure(latex);
  if (issue) return { ok: false, error: fieldIssueMessage(issue) };
  try {
    return {
      ok: true,
      html: katex.renderToString(latex, { ...OPTIONS, output, displayMode })
    };
  } catch (error) {
    return {
      ok: false,
      error: translateKatexError(error instanceof Error ? error.message : String(error))
    };
  }
}

export function renderLatex(latex: string, displayMode = true): RenderResult {
  const key = `${displayMode ? 'd' : 'i'}:${latex}`;
  const cached = cache.get(key);
  if (cached) return cached;
  // Le MathML caché rend chaque formule lisible par les lecteurs d'écran.
  const result = run(latex, 'htmlAndMathml', displayMode);
  if (cache.size >= CACHE_LIMIT) cache.clear();
  cache.set(key, result);
  return result;
}

export function validateLatex(latex: string): { ok: true } | { ok: false; error: string } {
  const result = renderLatex(latex);
  return result.ok ? { ok: true } : result;
}

/** MathML brut produit par KaTeX, sans passage par le DOM. */
export function latexToKatexMathml(latex: string, displayMode = true): RenderResult {
  const result = run(latex, 'mathml', displayMode);
  if (!result.ok) return result;
  const start = result.html.indexOf('<math');
  const end = result.html.lastIndexOf('</math>');
  if (start < 0 || end < 0) return { ok: false, error: 'La conversion MathML a échoué.' };
  return { ok: true, html: result.html.slice(start, end + '</math>'.length) };
}
