/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

const category = 'sets' as const;

function symbol(
  id: string,
  name: string,
  unicode: string,
  latex: string,
  subcategory: string,
  description: string,
  keywords: string[],
  synonyms: string[] = []
): CatalogEntry {
  return {
    id: `set.${id}`,
    name,
    unicode,
    latex,
    subcategory,
    description,
    keywords,
    synonyms,
    category
  };
}

export const sets: CatalogEntry[] = [
  symbol(
    'naturals',
    'Entiers naturels',
    'ℕ',
    '\\mathbb{N}',
    'Ensembles de nombres',
    'Ensemble des entiers naturels.',
    ['naturels', 'entiers', 'n', 'ensemble'],
    ['grand n', 'n barre', 'n double barre']
  ),
  symbol(
    'integers',
    'Entiers relatifs',
    'ℤ',
    '\\mathbb{Z}',
    'Ensembles de nombres',
    'Ensemble des entiers relatifs.',
    ['relatifs', 'entiers', 'z', 'ensemble'],
    ['grand z', 'z barre', 'z double barre']
  ),
  symbol(
    'decimals',
    'Nombres décimaux',
    '𝔻',
    '\\mathbb{D}',
    'Ensembles de nombres',
    'Ensemble des nombres décimaux.',
    ['decimaux', 'd', 'ensemble'],
    ['grand d', 'd double barre']
  ),
  symbol(
    'rationals',
    'Nombres rationnels',
    'ℚ',
    '\\mathbb{Q}',
    'Ensembles de nombres',
    'Ensemble des nombres rationnels.',
    ['rationnels', 'q', 'ensemble', 'fractions'],
    ['grand q', 'q double barre']
  ),
  symbol(
    'reals',
    'Nombres réels',
    'ℝ',
    '\\mathbb{R}',
    'Ensembles de nombres',
    'Ensemble des nombres réels.',
    ['reels', 'r', 'ensemble'],
    ['grand r', 'r barre', 'r double barre']
  ),
  symbol(
    'complexes',
    'Nombres complexes',
    'ℂ',
    '\\mathbb{C}',
    'Ensembles de nombres',
    'Ensemble des nombres complexes.',
    ['complexes', 'c', 'ensemble'],
    ['grand c', 'c double barre']
  ),
  symbol(
    'in',
    'Appartient à',
    '∈',
    '\\in',
    'Appartenance',
    'Un élément appartient à un ensemble.',
    ['appartient', 'appartenance', 'element', 'dans'],
    ['est dans', 'est element de', 'fait partie de']
  ),
  symbol(
    'not-in',
    'N’appartient pas à',
    '∉',
    '\\notin',
    'Appartenance',
    'Un élément n’appartient pas à un ensemble.',
    ['appartient', 'non appartenance', 'non', 'element'],
    ['pas dans', 'n est pas dans', 'non appartient']
  ),
  symbol(
    'contains',
    'Contient l’élément',
    '∋',
    '\\ni',
    'Appartenance',
    'L’ensemble contient cet élément.',
    ['contient', 'element', 'appartenance'],
    ['appartient inverse']
  ),
  symbol(
    'subset',
    'Inclusion stricte',
    '⊂',
    '\\subset',
    'Inclusion',
    'Inclus dans, strictement selon la convention.',
    ['inclus', 'inclusion', 'stricte', 'sous ensemble'],
    ['est inclus dans', 'sous ensemble strict']
  ),
  symbol(
    'subseteq',
    'Inclus ou égal',
    '⊆',
    '\\subseteq',
    'Inclusion',
    'Inclus dans ou égal à.',
    ['inclus', 'inclusion', 'egal', 'sous ensemble'],
    ['sous ensemble', 'inclus ou egal']
  ),
  symbol(
    'supset',
    'Contient (strict)',
    '⊃',
    '\\supset',
    'Inclusion',
    'Contient strictement.',
    ['contient', 'inclusion', 'stricte', 'sur ensemble'],
    ['inclusion inverse']
  ),
  symbol(
    'supseteq',
    'Contient ou égal',
    '⊇',
    '\\supseteq',
    'Inclusion',
    'Contient ou est égal à.',
    ['contient', 'inclusion', 'egal', 'sur ensemble'],
    []
  ),
  symbol(
    'not-subset',
    'Non inclus',
    '⊄',
    '\\not\\subset',
    'Inclusion',
    'N’est pas inclus dans.',
    ['non inclus', 'inclusion', 'non'],
    ['pas inclus']
  ),
  symbol(
    'union',
    'Union',
    '∪',
    '\\cup',
    'Opérations',
    'Réunion de deux ensembles.',
    ['union', 'reunion', 'ou', 'ensemble'],
    ['u majuscule', 'reunion de']
  ),
  symbol(
    'intersection',
    'Intersection',
    '∩',
    '\\cap',
    'Opérations',
    'Éléments communs à deux ensembles.',
    ['intersection', 'inter', 'et', 'ensemble'],
    ['u a l envers', 'inter']
  ),
  symbol(
    'big-union',
    'Grande union',
    '⋃',
    '\\bigcup',
    'Opérations',
    'Union d’une famille d’ensembles.',
    ['union', 'grande', 'famille'],
    []
  ),
  symbol(
    'big-intersection',
    'Grande intersection',
    '⋂',
    '\\bigcap',
    'Opérations',
    'Intersection d’une famille d’ensembles.',
    ['intersection', 'grande', 'famille'],
    []
  ),
  symbol(
    'empty',
    'Ensemble vide',
    '∅',
    '\\varnothing',
    'Ensembles particuliers',
    'Ensemble sans élément.',
    ['vide', 'ensemble', 'zero barre'],
    ['o barre', 'rond barre']
  ),
  symbol(
    'difference',
    'Différence',
    '∖',
    '\\setminus',
    'Opérations',
    'Éléments du premier ensemble qui ne sont pas dans le second.',
    ['difference', 'prive de', 'moins', 'antislash'],
    ['a prive de b']
  ),
  symbol(
    'symmetric-difference',
    'Différence symétrique',
    '△',
    '\\triangle',
    'Opérations',
    'Éléments appartenant à exactement un des deux ensembles.',
    ['difference', 'symetrique', 'delta'],
    []
  ),
  symbol('aleph', 'Aleph', 'ℵ', '\\aleph', 'Ensembles particuliers', 'Cardinal d’un ensemble infini.', ['aleph', 'cardinal', 'infini'], []),
  {
    id: 'set.complement',
    name: 'Complémentaire',
    description: 'Complémentaire d’un ensemble, noté par une barre.',
    category,
    subcategory: 'Opérations',
    keywords: ['complementaire', 'contraire', 'barre', 'ensemble'],
    synonyms: ['a barre', 'evenement contraire'],
    latex: '\\overline{A}',
    template: {
      latex: '\\overline{{{set}}}',
      fields: [
        {
          id: 'set',
          label: 'Ensemble',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        }
      ]
    }
  },
  {
    id: 'set.complement-c',
    name: 'Complémentaire (exposant)',
    description: 'Complémentaire noté en exposant.',
    category,
    subcategory: 'Opérations',
    keywords: ['complementaire', 'exposant', 'ensemble'],
    synonyms: ['a exposant c'],
    latex: 'A^{\\complement}',
    template: {
      latex: '{{set}}^{\\complement}',
      fields: [
        {
          id: 'set',
          label: 'Ensemble',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        }
      ]
    }
  },
  {
    id: 'set.extension',
    name: 'Ensemble en extension',
    description: 'Ensemble défini par la liste de ses éléments.',
    category,
    subcategory: 'Définition',
    keywords: ['ensemble', 'accolades', 'extension', 'elements', 'liste'],
    synonyms: ['liste d elements', 'ensemble entre accolades'],
    latex: '\\{1, 2, 3\\}',
    template: {
      latex: '\\{{{elements}}\\}',
      fields: [
        {
          id: 'elements',
          label: 'Éléments',
          kind: 'math',
          defaultValue: '1, 2, 3',
          placeholder: '1, 2, 3'
        }
      ]
    }
  },
  {
    id: 'set.comprehension',
    name: 'Ensemble en compréhension',
    description: 'Ensemble défini par une propriété.',
    category,
    subcategory: 'Définition',
    keywords: ['ensemble', 'comprehension', 'propriete', 'tel que'],
    synonyms: ['x tel que', 'accolades tel que'],
    latex: '\\{x \\in \\mathbb{R} \\mid x > 0\\}',
    template: {
      latex: '\\{{{element}} \\in {{set}} \\mid {{condition}}\\}',
      fields: [
        {
          id: 'element',
          label: 'Élément',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'set',
          label: 'Ensemble',
          kind: 'math',
          defaultValue: '\\mathbb{R}',
          placeholder: '\\mathbb{R}'
        },
        {
          id: 'condition',
          label: 'Condition',
          kind: 'math',
          defaultValue: 'x > 0',
          placeholder: 'x > 0'
        }
      ]
    }
  },
  {
    id: 'set.reals-plus',
    name: 'Réels positifs',
    description: 'Ensemble des réels positifs ou nuls.',
    category,
    subcategory: 'Ensembles de nombres',
    keywords: ['reels', 'positifs', 'plus', 'ensemble'],
    synonyms: ['r plus'],
    latex: '\\mathbb{R}_{+}'
  },
  {
    id: 'set.reals-star',
    name: 'Réels non nuls',
    description: 'Ensemble des réels privé de zéro.',
    category,
    subcategory: 'Ensembles de nombres',
    keywords: ['reels', 'non nuls', 'etoile', 'ensemble'],
    synonyms: ['r etoile', 'prive de zero'],
    latex: '\\mathbb{R}^{*}'
  },
  {
    id: 'set.cartesian',
    name: 'Produit cartésien',
    description: 'Produit cartésien de deux ensembles.',
    category,
    subcategory: 'Opérations',
    keywords: ['produit', 'cartesien', 'couple', 'ensemble'],
    synonyms: ['a croix b'],
    latex: 'A \\times B',
    template: {
      latex: '{{first}} \\times {{second}}',
      fields: [
        {
          id: 'first',
          label: 'Premier ensemble',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        },
        {
          id: 'second',
          label: 'Second ensemble',
          kind: 'text',
          defaultValue: 'B',
          placeholder: 'B'
        }
      ]
    }
  },
  {
    id: 'set.cardinal',
    name: 'Cardinal',
    description: 'Nombre d’éléments d’un ensemble.',
    category,
    subcategory: 'Ensembles particuliers',
    keywords: ['cardinal', 'nombre d elements', 'ensemble'],
    synonyms: ['card a'],
    latex: '\\operatorname{card}(A)',
    template: {
      latex: '\\operatorname{card}({{set}})',
      fields: [
        {
          id: 'set',
          label: 'Ensemble',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        }
      ]
    }
  }
];
