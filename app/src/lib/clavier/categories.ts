/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { Category, CategoryId } from '$lib/clavier/types';

export const CATEGORIES: Category[] = [
  {
    id: 'geometry',
    label: 'Géométrie',
    description: 'Angles, segments, vecteurs, droites et figures'
  },
  {
    id: 'algebra',
    label: 'Algèbre',
    description: 'Opérations, fractions, puissances, relations'
  },
  {
    id: 'analysis',
    label: 'Analyse',
    description: 'Limites, dérivées, intégrales, fonctions'
  },
  {
    id: 'sets',
    label: 'Ensembles',
    description: 'Ensembles de nombres, inclusion, union'
  },
  {
    id: 'greek',
    label: 'Lettres grecques',
    description: 'Minuscules, majuscules et variantes'
  },
  {
    id: 'logic',
    label: 'Logique',
    description: 'Quantificateurs, connecteurs, démonstration'
  },
  {
    id: 'other',
    label: 'Autres symboles',
    description: 'Flèches, matrices, probabilités, unités'
  }
];

export function categoryLabel(id: CategoryId): string {
  if (id === 'custom') return 'Mes formules';
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}
