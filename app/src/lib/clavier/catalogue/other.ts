/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

const category = 'other' as const;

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
    id: `oth.${id}`,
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

export const other: CatalogEntry[] = [
  symbol(
    'arrow-right',
    'Flèche droite',
    '→',
    '\\rightarrow',
    'Flèches',
    'Flèche vers la droite.',
    ['fleche', 'droite'],
    ['fleche a droite']
  ),
  symbol('arrow-left', 'Flèche gauche', '←', '\\leftarrow', 'Flèches', 'Flèche vers la gauche.', ['fleche', 'gauche'], ['fleche a gauche']),
  symbol(
    'arrow-up',
    'Flèche haut',
    '↑',
    '\\uparrow',
    'Flèches',
    'Flèche vers le haut, fonction croissante.',
    ['fleche', 'haut', 'croissante'],
    ['croissant']
  ),
  symbol(
    'arrow-down',
    'Flèche bas',
    '↓',
    '\\downarrow',
    'Flèches',
    'Flèche vers le bas, fonction décroissante.',
    ['fleche', 'bas', 'decroissante'],
    ['decroissant']
  ),
  symbol(
    'arrow-both',
    'Flèche double sens',
    '↔',
    '\\leftrightarrow',
    'Flèches',
    'Flèche dans les deux sens.',
    ['fleche', 'deux sens', 'gauche droite'],
    ['bijection']
  ),
  symbol(
    'arrow-ne',
    'Flèche oblique montante',
    '↗',
    '\\nearrow',
    'Flèches',
    'Tableau de variations : croissante.',
    ['fleche', 'croissante', 'variations', 'monte'],
    ['tableau de variations monte']
  ),
  symbol(
    'arrow-se',
    'Flèche oblique descendante',
    '↘',
    '\\searrow',
    'Flèches',
    'Tableau de variations : décroissante.',
    ['fleche', 'decroissante', 'variations', 'descend'],
    ['tableau de variations descend']
  ),
  symbol(
    'arrow-long',
    'Longue flèche',
    '⟶',
    '\\longrightarrow',
    'Flèches',
    'Flèche longue vers la droite.',
    ['fleche', 'longue', 'droite'],
    []
  ),
  symbol(
    'arrow-hook',
    'Injection',
    '↪',
    '\\hookrightarrow',
    'Flèches',
    'Flèche à crochet, injection.',
    ['fleche', 'crochet', 'injection'],
    ['injective']
  ),
  symbol(
    'arrow-two',
    'Surjection',
    '↠',
    '\\twoheadrightarrow',
    'Flèches',
    'Flèche à deux pointes, surjection.',
    ['fleche', 'surjection', 'double pointe'],
    ['surjective']
  ),
  symbol(
    'ldots',
    'Points de suspension',
    '…',
    '\\ldots',
    'Points',
    'Points de suspension en bas.',
    ['points', 'suspension', 'etc'],
    ['trois points']
  ),
  symbol(
    'cdots',
    'Points médians',
    '⋯',
    '\\cdots',
    'Points',
    'Points de suspension centrés.',
    ['points', 'suspension', 'centres'],
    ['trois points centres']
  ),
  symbol('vdots', 'Points verticaux', '⋮', '\\vdots', 'Points', 'Points de suspension verticaux.', ['points', 'vertical', 'matrice'], []),
  symbol(
    'ddots',
    'Points diagonaux',
    '⋱',
    '\\ddots',
    'Points',
    'Points de suspension en diagonale.',
    ['points', 'diagonale', 'matrice'],
    []
  ),
  symbol(
    'dagger',
    'Croix (adjoint)',
    '†',
    '\\dagger',
    'Opérateurs',
    'Transconjugué, adjoint.',
    ['adjoint', 'dague', 'croix'],
    ['transconjugue']
  ),
  symbol(
    'otimes',
    'Produit tensoriel',
    '⊗',
    '\\otimes',
    'Opérateurs',
    'Produit tensoriel.',
    ['tensoriel', 'produit', 'fois entoure'],
    ['croix entouree']
  ),
  symbol('ast', 'Astérisque', '∗', '\\ast', 'Opérateurs', 'Opérateur étoile, convolution.', ['etoile', 'asterisque', 'convolution'], []),
  symbol('bullet', 'Point épais', '∙', '\\bullet', 'Opérateurs', 'Opérateur point épais.', ['point', 'puce', 'operateur'], []),
  symbol(
    'hbar',
    'h barre',
    'ℏ',
    '\\hbar',
    'Constantes',
    'Constante de Planck réduite.',
    ['planck', 'physique', 'h barre'],
    ['constante de planck']
  ),
  symbol(
    'ell',
    'L cursif',
    'ℓ',
    '\\ell',
    'Constantes',
    'Lettre l cursive, souvent une limite.',
    ['l', 'cursif', 'limite', 'longueur'],
    ['petit l rond']
  ),
  symbol('re', 'Partie réelle', 'ℜ', '\\Re', 'Nombres complexes', 'Partie réelle d’un nombre complexe.', ['partie reelle', 'complexe'], []),
  symbol(
    'im',
    'Partie imaginaire',
    'ℑ',
    '\\Im',
    'Nombres complexes',
    'Partie imaginaire d’un nombre complexe.',
    ['partie imaginaire', 'complexe'],
    []
  ),
  {
    id: 'oth.conjugate',
    name: 'Conjugué',
    description: 'Conjugué d’un nombre complexe.',
    category,
    subcategory: 'Nombres complexes',
    keywords: ['conjugue', 'complexe', 'barre'],
    synonyms: ['z barre'],
    latex: '\\overline{z}',
    template: {
      latex: '\\overline{{{value}}}',
      fields: [
        {
          id: 'value',
          label: 'Nombre',
          kind: 'math',
          defaultValue: 'z',
          placeholder: 'z'
        }
      ]
    }
  },
  {
    id: 'oth.modulus-arg',
    name: 'Forme exponentielle',
    description: 'Nombre complexe sous forme exponentielle.',
    category,
    subcategory: 'Nombres complexes',
    keywords: ['forme exponentielle', 'complexe', 'module', 'argument'],
    synonyms: ['r e i theta'],
    latex: 'r\\mathrm{e}^{\\mathrm{i}\\theta}',
    template: {
      latex: '{{modulus}}\\mathrm{e}^{\\mathrm{i}{{argument}}}',
      fields: [
        {
          id: 'modulus',
          label: 'Module',
          kind: 'math',
          defaultValue: 'r',
          placeholder: 'r'
        },
        {
          id: 'argument',
          label: 'Argument',
          kind: 'math',
          defaultValue: '\\theta',
          placeholder: 'theta'
        }
      ]
    }
  },
  {
    id: 'oth.probability',
    name: 'Probabilité',
    description: 'Probabilité d’un événement.',
    category,
    subcategory: 'Probabilités',
    keywords: ['probabilite', 'evenement', 'p de a'],
    synonyms: ['p de a'],
    latex: 'P(A)',
    template: {
      latex: 'P({{event}})',
      fields: [
        {
          id: 'event',
          label: 'Événement',
          kind: 'math',
          defaultValue: 'A',
          placeholder: 'A'
        }
      ]
    }
  },
  {
    id: 'oth.conditional',
    name: 'Probabilité conditionnelle',
    description: 'Probabilité de A sachant B, notation française.',
    category,
    subcategory: 'Probabilités',
    keywords: ['probabilite', 'conditionnelle', 'sachant'],
    synonyms: ['a sachant b', 'p indice b de a'],
    latex: 'P_{B}(A)',
    template: {
      latex: 'P_{{{given}}}({{event}})',
      fields: [
        {
          id: 'event',
          label: 'Événement',
          kind: 'math',
          defaultValue: 'A',
          placeholder: 'A'
        },
        {
          id: 'given',
          label: 'Sachant',
          kind: 'math',
          defaultValue: 'B',
          placeholder: 'B'
        }
      ]
    }
  },
  {
    id: 'oth.expectation',
    name: 'Espérance',
    description: 'Espérance d’une variable aléatoire.',
    category,
    subcategory: 'Probabilités',
    keywords: ['esperance', 'variable aleatoire', 'moyenne', 'statistiques'],
    synonyms: ['e de x'],
    latex: 'E(X)',
    template: {
      latex: 'E({{variable}})',
      fields: [
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'X',
          placeholder: 'X'
        }
      ]
    }
  },
  {
    id: 'oth.variance',
    name: 'Variance',
    description: 'Variance d’une variable aléatoire.',
    category,
    subcategory: 'Probabilités',
    keywords: ['variance', 'variable aleatoire', 'statistiques'],
    synonyms: ['v de x'],
    latex: 'V(X)',
    template: {
      latex: 'V({{variable}})',
      fields: [
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'X',
          placeholder: 'X'
        }
      ]
    }
  },
  {
    id: 'oth.mean',
    name: 'Moyenne',
    description: 'Moyenne notée avec une barre.',
    category,
    subcategory: 'Probabilités',
    keywords: ['moyenne', 'statistiques', 'x barre'],
    synonyms: ['x barre', 'moyenne arithmetique'],
    latex: '\\bar{x}',
    template: {
      latex: '\\bar{{{variable}}}',
      fields: [
        {
          id: 'variable',
          label: 'Variable',
          kind: 'text',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'oth.matrix-2',
    name: 'Matrice 2 × 2',
    description: 'Matrice carrée de taille 2.',
    category,
    subcategory: 'Matrices',
    keywords: ['matrice', 'tableau', 'parentheses', 'algebre lineaire'],
    synonyms: ['matrice carree', 'matrice deux lignes'],
    latex: '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}',
    template: {
      latex: '\\begin{pmatrix}{{a}}&{{b}}\\\\{{c}}&{{d}}\\end{pmatrix}',
      fields: [
        {
          id: 'a',
          label: 'Ligne 1, colonne 1',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'b',
          label: 'Ligne 1, colonne 2',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        },
        {
          id: 'c',
          label: 'Ligne 2, colonne 1',
          kind: 'math',
          defaultValue: 'c',
          placeholder: 'c'
        },
        {
          id: 'd',
          label: 'Ligne 2, colonne 2',
          kind: 'math',
          defaultValue: 'd',
          placeholder: 'd'
        }
      ]
    }
  },
  {
    id: 'oth.determinant',
    name: 'Déterminant 2 × 2',
    description: 'Déterminant d’une matrice de taille 2.',
    category,
    subcategory: 'Matrices',
    keywords: ['determinant', 'matrice', 'algebre lineaire'],
    synonyms: ['det'],
    latex: '\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}',
    template: {
      latex: '\\begin{vmatrix}{{a}}&{{b}}\\\\{{c}}&{{d}}\\end{vmatrix}',
      fields: [
        {
          id: 'a',
          label: 'Ligne 1, colonne 1',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'b',
          label: 'Ligne 1, colonne 2',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        },
        {
          id: 'c',
          label: 'Ligne 2, colonne 1',
          kind: 'math',
          defaultValue: 'c',
          placeholder: 'c'
        },
        {
          id: 'd',
          label: 'Ligne 2, colonne 2',
          kind: 'math',
          defaultValue: 'd',
          placeholder: 'd'
        }
      ]
    }
  },
  {
    id: 'oth.transpose',
    name: 'Transposée',
    description: 'Transposée d’une matrice.',
    category,
    subcategory: 'Matrices',
    keywords: ['transposee', 'matrice', 'algebre lineaire'],
    synonyms: ['a transpose'],
    latex: '{}^{t}A',
    template: {
      latex: '{}^{t}{{matrix}}',
      fields: [
        {
          id: 'matrix',
          label: 'Matrice',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        }
      ]
    }
  }
];
