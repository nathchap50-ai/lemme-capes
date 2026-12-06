/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

const category = 'geometry' as const;

export const geometry: CatalogEntry[] = [
  {
    id: 'geo.angle-hat',
    name: 'Angle à trois lettres',
    description: 'Angle noté avec un chapeau couvrant les trois lettres.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'chapeau', 'sommet', 'trois lettres', 'geometrie'],
    synonyms: ['angle chapeau', 'angle abc', 'chapeau sur abc', 'widehat'],
    latex: '\\widehat{ABC}',
    template: {
      latex: '\\widehat{{{points}}}',
      fields: [
        {
          id: 'points',
          label: 'Lettres de l’angle',
          kind: 'text',
          defaultValue: 'ABC',
          placeholder: 'ABC'
        }
      ]
    }
  },
  {
    id: 'geo.angle-symbol',
    name: 'Angle simple',
    description: 'Symbole d’angle.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'symbole'],
    synonyms: ['signe angle', 'angle simple'],
    unicode: '∠',
    latex: '\\angle'
  },
  {
    id: 'geo.angle-named',
    name: 'Angle avec symbole',
    description: 'Angle écrit avec le signe ∠ suivi des lettres.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'lettres'],
    synonyms: ['angle signe abc'],
    latex: '\\angle ABC',
    template: {
      latex: '\\angle {{points}}',
      fields: [
        {
          id: 'points',
          label: 'Lettres de l’angle',
          kind: 'text',
          defaultValue: 'ABC',
          placeholder: 'ABC'
        }
      ]
    }
  },
  {
    id: 'geo.angle-oriented',
    name: 'Angle orienté',
    description: 'Angle orienté de deux vecteurs.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'oriente', 'vecteurs', 'mesure'],
    synonyms: ['angle de vecteurs', 'angle oriente de vecteurs'],
    latex: '\\left(\\overrightarrow{u},\\overrightarrow{v}\\right)',
    template: {
      latex: '\\left(\\overrightarrow{{{u}}},\\overrightarrow{{{v}}}\\right)',
      fields: [
        {
          id: 'u',
          label: 'Premier vecteur',
          kind: 'text',
          defaultValue: 'u',
          placeholder: 'u'
        },
        {
          id: 'v',
          label: 'Second vecteur',
          kind: 'text',
          defaultValue: 'v',
          placeholder: 'v'
        }
      ]
    }
  },
  {
    id: 'geo.measured-angle',
    name: 'Angle mesuré',
    description: 'Symbole d’angle mesuré.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'mesure', 'arc'],
    synonyms: ['mesure angle'],
    unicode: '∡',
    latex: '\\measuredangle'
  },
  {
    id: 'geo.right-angle',
    name: 'Angle droit',
    description: 'Symbole de l’angle droit.',
    category,
    subcategory: 'Angles',
    keywords: ['angle', 'droit', '90 degres'],
    synonyms: ['quatre vingt dix degres'],
    unicode: '∟',
    latex: '∟'
  },
  {
    id: 'geo.degree',
    name: 'Degré',
    description: 'Unité de mesure d’angle.',
    category,
    subcategory: 'Angles',
    keywords: ['degre', 'angle', 'temperature', 'unite'],
    synonyms: ['rond degre', 'petit rond'],
    unicode: '°',
    latex: '^{\\circ}'
  },
  {
    id: 'geo.degree-value',
    name: 'Mesure en degrés',
    description: 'Une valeur suivie du symbole degré.',
    category,
    subcategory: 'Angles',
    keywords: ['degre', 'angle', 'mesure'],
    synonyms: ['90 degres', 'valeur en degres'],
    latex: '90^{\\circ}',
    template: {
      latex: '{{value}}^{\\circ}',
      fields: [
        {
          id: 'value',
          label: 'Valeur',
          kind: 'math',
          defaultValue: '90',
          placeholder: '90'
        }
      ]
    }
  },
  {
    id: 'geo.segment',
    name: 'Segment',
    description: 'Segment noté avec une barre au-dessus des lettres.',
    category,
    subcategory: 'Droites et segments',
    keywords: ['segment', 'barre', 'overline'],
    synonyms: ['barre sur ab', 'segment ab', 'trait au dessus'],
    latex: '\\overline{AB}',
    template: {
      latex: '\\overline{{{points}}}',
      fields: [
        {
          id: 'points',
          label: 'Extrémités',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.segment-brackets',
    name: 'Segment entre crochets',
    description: 'Notation française du segment : [AB].',
    category,
    subcategory: 'Droites et segments',
    keywords: ['segment', 'crochets'],
    synonyms: ['segment ab crochets'],
    latex: '[AB]',
    template: {
      latex: '[{{points}}]',
      fields: [
        {
          id: 'points',
          label: 'Extrémités',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.line',
    name: 'Droite',
    description: 'Droite passant par deux points : (AB).',
    category,
    subcategory: 'Droites et segments',
    keywords: ['droite', 'parentheses', 'points'],
    synonyms: ['droite ab'],
    latex: '(AB)',
    template: {
      latex: '({{points}})',
      fields: [
        {
          id: 'points',
          label: 'Points',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.line-arrow',
    name: 'Droite avec double flèche',
    description: 'Notation de droite surmontée d’une double flèche.',
    category,
    subcategory: 'Droites et segments',
    keywords: ['droite', 'double fleche'],
    synonyms: ['fleche double au dessus'],
    latex: '\\overleftrightarrow{AB}',
    template: {
      latex: '\\overleftrightarrow{{{points}}}',
      fields: [
        {
          id: 'points',
          label: 'Points',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.ray',
    name: 'Demi-droite',
    description: 'Demi-droite d’origine A passant par B : [AB).',
    category,
    subcategory: 'Droites et segments',
    keywords: ['demi droite', 'origine', 'rayon'],
    synonyms: ['demidroite', 'demi-droite ab'],
    latex: '[AB)',
    template: {
      latex: '[{{points}})',
      fields: [
        {
          id: 'points',
          label: 'Origine puis point',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.vector',
    name: 'Vecteur',
    description: 'Vecteur noté avec une flèche couvrant toutes les lettres.',
    category,
    subcategory: 'Vecteurs',
    keywords: ['vecteur', 'fleche', 'overrightarrow'],
    synonyms: ['fleche sur ab', 'vecteur ab', 'notation vectorielle'],
    latex: '\\overrightarrow{AB}',
    template: {
      latex: '\\overrightarrow{{{points}}}',
      fields: [
        {
          id: 'points',
          label: 'Lettres du vecteur',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.vector-letter',
    name: 'Vecteur à une lettre',
    description: 'Vecteur noté par une seule lettre : u, v, n…',
    category,
    subcategory: 'Vecteurs',
    keywords: ['vecteur', 'fleche', 'lettre'],
    synonyms: ['vecteur u', 'vec'],
    latex: '\\vec{u}',
    template: {
      latex: '\\vec{{{letter}}}',
      fields: [
        {
          id: 'letter',
          label: 'Lettre',
          kind: 'text',
          defaultValue: 'u',
          placeholder: 'u'
        }
      ]
    }
  },
  {
    id: 'geo.vector-coords',
    name: 'Coordonnées d’un vecteur',
    description: 'Vecteur avec ses coordonnées en colonne.',
    category,
    subcategory: 'Vecteurs',
    keywords: ['vecteur', 'coordonnees', 'colonne', 'composantes'],
    synonyms: ['vecteur colonne'],
    latex: '\\vec{u}\\begin{pmatrix}x\\\\y\\end{pmatrix}',
    template: {
      latex: '\\vec{{{letter}}}\\begin{pmatrix}{{x}}\\\\{{y}}\\end{pmatrix}',
      fields: [
        {
          id: 'letter',
          label: 'Vecteur',
          kind: 'text',
          defaultValue: 'u',
          placeholder: 'u'
        },
        {
          id: 'x',
          label: 'Abscisse',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'y',
          label: 'Ordonnée',
          kind: 'math',
          defaultValue: 'y',
          placeholder: 'y'
        }
      ]
    }
  },
  {
    id: 'geo.norm',
    name: 'Norme',
    description: 'Norme d’un vecteur.',
    category,
    subcategory: 'Vecteurs',
    keywords: ['norme', 'vecteur', 'longueur', 'double barre'],
    synonyms: ['norme du vecteur', 'double barre verticale'],
    latex: '\\left\\|\\overrightarrow{AB}\\right\\|',
    template: {
      latex: '\\left\\|\\overrightarrow{{{points}}}\\right\\|',
      fields: [
        {
          id: 'points',
          label: 'Lettres du vecteur',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.dot-product',
    name: 'Produit scalaire',
    description: 'Produit scalaire de deux vecteurs.',
    category,
    subcategory: 'Vecteurs',
    keywords: ['produit', 'scalaire', 'vecteurs'],
    synonyms: ['u point v'],
    latex: '\\vec{u}\\cdot\\vec{v}',
    template: {
      latex: '\\vec{{{u}}}\\cdot\\vec{{{v}}}',
      fields: [
        {
          id: 'u',
          label: 'Premier vecteur',
          kind: 'text',
          defaultValue: 'u',
          placeholder: 'u'
        },
        {
          id: 'v',
          label: 'Second vecteur',
          kind: 'text',
          defaultValue: 'v',
          placeholder: 'v'
        }
      ]
    }
  },
  {
    id: 'geo.cross-product',
    name: 'Produit vectoriel',
    description: 'Produit vectoriel de deux vecteurs.',
    category,
    subcategory: 'Vecteurs',
    keywords: ['produit', 'vectoriel', 'vecteurs'],
    synonyms: ['u vectoriel v'],
    latex: '\\vec{u}\\wedge\\vec{v}',
    template: {
      latex: '\\vec{{{u}}}\\wedge\\vec{{{v}}}',
      fields: [
        {
          id: 'u',
          label: 'Premier vecteur',
          kind: 'text',
          defaultValue: 'u',
          placeholder: 'u'
        },
        {
          id: 'v',
          label: 'Second vecteur',
          kind: 'text',
          defaultValue: 'v',
          placeholder: 'v'
        }
      ]
    }
  },
  {
    id: 'geo.length',
    name: 'Longueur',
    description: 'Longueur du segment : AB = valeur.',
    category,
    subcategory: 'Droites et segments',
    keywords: ['longueur', 'distance', 'mesure'],
    synonyms: ['distance ab', 'ab egale'],
    latex: 'AB = 5',
    template: {
      latex: '{{points}} = {{value}}',
      fields: [
        {
          id: 'points',
          label: 'Segment',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        },
        {
          id: 'value',
          label: 'Valeur',
          kind: 'math',
          defaultValue: '5',
          placeholder: '5'
        }
      ]
    }
  },
  {
    id: 'geo.parallel',
    name: 'Parallèle',
    description: 'Deux droites parallèles.',
    category,
    subcategory: 'Positions relatives',
    keywords: ['parallele', 'droites', 'double barre'],
    synonyms: ['est parallele a', 'paralleles'],
    unicode: '∥',
    latex: '\\parallel'
  },
  {
    id: 'geo.not-parallel',
    name: 'Non parallèle',
    description: 'Deux droites non parallèles.',
    category,
    subcategory: 'Positions relatives',
    keywords: ['parallele', 'non', 'secantes'],
    synonyms: ['pas parallele'],
    unicode: '∦',
    latex: '\\nparallel'
  },
  {
    id: 'geo.perpendicular',
    name: 'Perpendiculaire',
    description: 'Deux droites perpendiculaires.',
    category,
    subcategory: 'Positions relatives',
    keywords: ['perpendiculaire', 'orthogonal', 'angle droit'],
    synonyms: ['est perpendiculaire a', 'orthogonale'],
    unicode: '⊥',
    latex: '\\perp'
  },
  {
    id: 'geo.triangle',
    name: 'Triangle',
    description: 'Symbole de triangle.',
    category,
    subcategory: 'Figures',
    keywords: ['triangle', 'figure'],
    synonyms: ['delta triangle'],
    unicode: '△',
    latex: '\\triangle'
  },
  {
    id: 'geo.triangle-named',
    name: 'Triangle nommé',
    description: 'Triangle suivi de ses trois sommets.',
    category,
    subcategory: 'Figures',
    keywords: ['triangle', 'sommets', 'figure'],
    synonyms: ['triangle abc'],
    latex: '\\triangle ABC',
    template: {
      latex: '\\triangle {{points}}',
      fields: [
        {
          id: 'points',
          label: 'Sommets',
          kind: 'text',
          defaultValue: 'ABC',
          placeholder: 'ABC'
        }
      ]
    }
  },
  {
    id: 'geo.circle',
    name: 'Cercle',
    description: 'Symbole de cercle.',
    category,
    subcategory: 'Figures',
    keywords: ['cercle', 'rond', 'figure'],
    synonyms: ['disque'],
    unicode: '○',
    latex: '\\bigcirc'
  },
  {
    id: 'geo.circle-named',
    name: 'Cercle de centre et rayon',
    description: 'Cercle défini par son centre et son rayon.',
    category,
    subcategory: 'Figures',
    keywords: ['cercle', 'centre', 'rayon'],
    synonyms: ['cercle c', 'cercle de centre o'],
    latex: '\\mathcal{C}(O, r)',
    template: {
      latex: '\\mathcal{C}({{center}}, {{radius}})',
      fields: [
        {
          id: 'center',
          label: 'Centre',
          kind: 'text',
          defaultValue: 'O',
          placeholder: 'O'
        },
        {
          id: 'radius',
          label: 'Rayon',
          kind: 'math',
          defaultValue: 'r',
          placeholder: 'r'
        }
      ]
    }
  },
  {
    id: 'geo.arc',
    name: 'Arc de cercle',
    description: 'Arc de cercle entre deux points.',
    category,
    subcategory: 'Figures',
    keywords: ['arc', 'cercle', 'courbe'],
    synonyms: ['arc ab', 'overarc'],
    latex: '\\overset{\\frown}{AB}',
    template: {
      latex: '\\overset{\\frown}{{{points}}}',
      fields: [
        {
          id: 'points',
          label: 'Extrémités',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  },
  {
    id: 'geo.square',
    name: 'Carré',
    description: 'Symbole de carré.',
    category,
    subcategory: 'Figures',
    keywords: ['carre', 'figure', 'quadrilatere'],
    synonyms: ['carre vide'],
    unicode: '□',
    latex: '\\square'
  },
  {
    id: 'geo.parallelogram',
    name: 'Parallélogramme',
    description: 'Symbole de parallélogramme.',
    category,
    subcategory: 'Figures',
    keywords: ['parallelogramme', 'figure', 'quadrilatere'],
    synonyms: [],
    unicode: '▱',
    latex: '▱'
  },
  {
    id: 'geo.congruent',
    name: 'Congruent',
    description: 'Figures congruentes ou isométriques.',
    category,
    subcategory: 'Relations',
    keywords: ['congruence', 'isometrique', 'egal'],
    synonyms: ['triangles egaux', 'superposables'],
    unicode: '≅',
    latex: '\\cong'
  },
  {
    id: 'geo.similar',
    name: 'Semblable',
    description: 'Figures semblables, similitude.',
    category,
    subcategory: 'Relations',
    keywords: ['similitude', 'semblable', 'tilde'],
    synonyms: ['triangles semblables', 'similaire'],
    unicode: '∼',
    latex: '\\sim'
  },
  {
    id: 'geo.point-on',
    name: 'Point appartenant à une droite',
    description: 'Le point appartient à la droite ou la figure.',
    category,
    subcategory: 'Relations',
    keywords: ['appartient', 'point', 'droite', 'appartenance'],
    synonyms: ['a appartient a d', 'point sur droite'],
    latex: 'A \\in (d)',
    template: {
      latex: '{{point}} \\in ({{line}})',
      fields: [
        {
          id: 'point',
          label: 'Point',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        },
        {
          id: 'line',
          label: 'Droite',
          kind: 'text',
          defaultValue: 'd',
          placeholder: 'd'
        }
      ]
    }
  },
  {
    id: 'geo.point-coords',
    name: 'Point et coordonnées',
    description: 'Point avec ses coordonnées dans un repère.',
    category,
    subcategory: 'Repères',
    keywords: ['point', 'coordonnees', 'repere', 'abscisse', 'ordonnee'],
    synonyms: ['a de coordonnees'],
    latex: 'A(x\\,;y)',
    template: {
      latex: '{{point}}({{x}}\\,;{{y}})',
      fields: [
        {
          id: 'point',
          label: 'Point',
          kind: 'text',
          defaultValue: 'A',
          placeholder: 'A'
        },
        {
          id: 'x',
          label: 'Abscisse',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'y',
          label: 'Ordonnée',
          kind: 'math',
          defaultValue: 'y',
          placeholder: 'y'
        }
      ]
    }
  },
  {
    id: 'geo.frame',
    name: 'Repère orthonormé',
    description: 'Repère du plan défini par une origine et deux vecteurs.',
    category,
    subcategory: 'Repères',
    keywords: ['repere', 'orthonorme', 'plan', 'origine'],
    synonyms: ['o i j', 'repere du plan'],
    latex: '(O\\,;\\vec{\\imath},\\vec{\\jmath})'
  },
  {
    id: 'geo.midpoint',
    name: 'Milieu',
    description: 'I est le milieu du segment [AB].',
    category,
    subcategory: 'Relations',
    keywords: ['milieu', 'segment'],
    synonyms: ['i milieu de ab'],
    latex: 'I = m_{[AB]}',
    template: {
      latex: '{{point}} = m_{[{{segment}}]}',
      fields: [
        {
          id: 'point',
          label: 'Point',
          kind: 'text',
          defaultValue: 'I',
          placeholder: 'I'
        },
        {
          id: 'segment',
          label: 'Segment',
          kind: 'text',
          defaultValue: 'AB',
          placeholder: 'AB'
        }
      ]
    }
  }
];
