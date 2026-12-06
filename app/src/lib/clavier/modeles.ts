/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { TemplateDefinition, TemplateField } from '$lib/clavier/types';
import { checkLatexStructure, escapeLatexText, fieldIssueMessage, normalizeMathInput } from '$lib/clavier/saisie';
import { validateLatex } from '$lib/clavier/katex';

export type TemplateValues = Record<string, string>;

export interface FieldError {
  fieldId: string;
  message: string;
}

export interface TemplateBuild {
  latex: string;
  /** Vrai seulement si la formule est complète et rendue sans erreur : elle peut être copiée. */
  ready: boolean;
  errors: FieldError[];
  missing: string[];
}

const SLOT = /\{\{(\w+)\}\}/g;
const EMPTY_SLOT = '\\square';

export function defaultValues(template: TemplateDefinition): TemplateValues {
  return Object.fromEntries(template.fields.map((field) => [field.id, field.defaultValue]));
}

function compileField(field: TemplateField, raw: string): { latex: string; error?: string } {
  const value = raw.trim();
  if (field.kind === 'text') return { latex: escapeLatexText(value) };
  const normalized = normalizeMathInput(value);
  const issue = checkLatexStructure(normalized);
  if (issue) return { latex: EMPTY_SLOT, error: fieldIssueMessage(issue) };
  const check = validateLatex(normalized);
  if (!check.ok) return { latex: EMPTY_SLOT, error: check.error };
  return { latex: normalized };
}

/**
 * Remplit un modèle. Chaque champ est contrôlé isolément : une valeur incorrecte
 * est remplacée par une case vide et signalée, sans jamais casser la formule entière.
 */
export function buildTemplate(template: TemplateDefinition, values: TemplateValues): TemplateBuild {
  const errors: FieldError[] = [];
  const missing: string[] = [];
  const compiled = new Map<string, string>();

  for (const field of template.fields) {
    const raw = values[field.id] ?? '';
    if (!raw.trim()) {
      if (!field.optional) missing.push(field.id);
      compiled.set(field.id, EMPTY_SLOT);
      continue;
    }
    const { latex, error } = compileField(field, raw);
    if (error) errors.push({ fieldId: field.id, message: error });
    compiled.set(field.id, latex);
  }

  const variant = template.variants?.find((candidate) => !(values[candidate.whenEmpty] ?? '').trim());
  const source = variant?.latex ?? template.latex;
  const latex = source.replace(SLOT, (_, id: string) => compiled.get(id) ?? EMPTY_SLOT);

  if (!errors.length && !missing.length) {
    const check = validateLatex(latex);
    if (!check.ok)
      errors.push({
        fieldId: template.fields[0]?.id ?? '',
        message: check.error
      });
  }

  return { latex, ready: !errors.length && !missing.length, errors, missing };
}
