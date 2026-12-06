/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
export type CategoryId = 'geometry' | 'algebra' | 'analysis' | 'sets' | 'greek' | 'logic' | 'other' | 'custom';

export type FieldKind =
  /** Lettres ou libellés affichés tels quels (ABC) : tout caractère spécial est échappé. */
  | 'text'
  /** Expression mathématique (x+1, x^2, \pi) : validée et normalisée. */
  | 'math';

export interface TemplateField {
  id: string;
  label: string;
  kind: FieldKind;
  defaultValue: string;
  placeholder?: string;
  /** Un champ facultatif vide est retiré de la formule au lieu d'afficher une case. */
  optional?: boolean;
}

export interface TemplateVariant {
  /** La variante s'applique quand ce champ facultatif est vide. */
  whenEmpty: string;
  latex: string;
}

export interface TemplateDefinition {
  /** Formule avec des emplacements {{champ}}. */
  latex: string;
  fields: TemplateField[];
  variants?: TemplateVariant[];
}

export interface CatalogEntry {
  /** Identifiant stable : les favoris y font référence, ne jamais le renommer. */
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  subcategory?: string;
  keywords: string[];
  synonyms: string[];
  /** Présent uniquement pour un vrai caractère Unicode, jamais pour une formule structurée. */
  unicode?: string;
  /** LaTeX du symbole, ou rendu d'exemple pour un modèle. */
  latex: string;
  template?: TemplateDefinition;
}

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
}
