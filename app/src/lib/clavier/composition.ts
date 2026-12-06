/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import { getCatalogEntry } from '$lib/clavier/catalogue';
import { validateLatex } from '$lib/clavier/katex';
import { normalizeMathInput } from '$lib/clavier/saisie';
import { buildTemplate, defaultValues } from '$lib/clavier/modeles';

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

export type ComposerBlock =
  | { id: string; kind: 'math'; source: string; raw?: boolean }
  | { id: string; kind: 'symbol'; entryId: string }
  | {
      id: string;
      kind: 'template';
      entryId: string;
      values: Record<string, string>;
    };

export interface BlockCompilation {
  latex: string;
  error?: string;
  label: string;
}

export function compileBlock(block: ComposerBlock): BlockCompilation {
  if (block.kind === 'math') {
    const latex = block.raw ? block.source : normalizeMathInput(block.source);
    const check = validateLatex(latex);
    return {
      latex,
      error: check.ok ? undefined : check.error,
      label: block.raw ? 'LaTeX' : 'Texte'
    };
  }
  const entry = getCatalogEntry(block.entryId);
  if (!entry) return { latex: '', error: 'Élément inconnu.', label: 'Inconnu' };
  if (block.kind === 'symbol' || !entry.template) return { latex: entry.latex, label: entry.name };
  const build = buildTemplate(entry.template, block.values);
  const error = build.errors[0]?.message ?? (build.missing.length ? 'Un champ est vide.' : undefined);
  return { latex: build.latex, error, label: entry.name };
}

export interface Composition {
  latex: string;
  ready: boolean;
  error?: string;
}

export function compose(blocks: ComposerBlock[]): Composition {
  const compiled = blocks.map(compileBlock);
  const latex = compiled
    .map((block) => block.latex)
    .join(' ')
    .trim();
  const blockError = compiled.find((block) => block.error)?.error;
  if (blockError) return { latex, ready: false, error: blockError };
  if (!latex) return { latex, ready: false };
  const check = validateLatex(latex);
  return check.ok ? { latex, ready: true } : { latex, ready: false, error: check.error };
}

export function sanitizeBlocks(data: unknown): ComposerBlock[] {
  if (!Array.isArray(data)) return [];
  const blocks: ComposerBlock[] = [];
  for (const raw of data) {
    const value = asRecord(raw);
    const id = typeof value.id === 'string' ? value.id : null;
    if (!id) continue;
    if (value.kind === 'math' && typeof value.source === 'string') {
      blocks.push({
        id,
        kind: 'math',
        source: value.source,
        raw: value.raw === true
      });
    } else if (value.kind === 'symbol' && typeof value.entryId === 'string' && getCatalogEntry(value.entryId)) {
      blocks.push({ id, kind: 'symbol', entryId: value.entryId });
    } else if (value.kind === 'template' && typeof value.entryId === 'string') {
      const template = getCatalogEntry(value.entryId)?.template;
      if (!template) continue;
      const stored = asRecord(value.values);
      const values = defaultValues(template);
      for (const field of template.fields) {
        if (typeof stored[field.id] === 'string') values[field.id] = stored[field.id] as string;
      }
      blocks.push({ id, kind: 'template', entryId: value.entryId, values });
    }
  }
  return blocks;
}

export function serializeBlocks(blocks: ComposerBlock[]): string {
  return JSON.stringify(blocks);
}

export function parseBlocks(serialized: string): ComposerBlock[] {
  try {
    return sanitizeBlocks(JSON.parse(serialized));
  } catch {
    return [];
  }
}
