/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

const category = 'algebra' as const;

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
    id: `alg.${id}`,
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

export const algebra: CatalogEntry[] = [
  // Modèles structurés
  {
    id: 'alg.fraction',
    name: 'Fraction',
    description: 'Numérateur au-dessus du dénominateur.',
    category,
    subcategory: 'Modèles',
    keywords: ['fraction', 'quotient', 'numerateur', 'denominateur', 'division'],
    synonyms: ['barre de fraction', 'a sur b', 'frac'],
    latex: '\\frac{3}{4}',
    template: {
      latex: '\\frac{{{numerator}}}{{{denominator}}}',
      fields: [
        {
          id: 'numerator',
          label: 'Numérateur',
          kind: 'math',
          defaultValue: '3',
          placeholder: 'x+1'
        },
        {
          id: 'denominator',
          label: 'Dénominateur',
          kind: 'math',
          defaultValue: '4',
          placeholder: '2'
        }
      ]
    }
  },
  {
    id: 'alg.power',
    name: 'Puissance',
    description: 'Une base élevée à un exposant.',
    category,
    subcategory: 'Modèles',
    keywords: ['puissance', 'exposant', 'carre', 'cube', 'base'],
    synonyms: ['au carre', 'au cube', 'x carre', 'x au carre', 'exposant 2'],
    latex: 'x^{2}',
    template: {
      latex: '{{{base}}}^{{{exponent}}}',
      fields: [
        {
          id: 'base',
          label: 'Base',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'exponent',
          label: 'Exposant',
          kind: 'math',
          defaultValue: '2',
          placeholder: '2'
        }
      ]
    }
  },
  {
    id: 'alg.subscript',
    name: 'Indice',
    description: 'Une lettre suivie d’un indice, comme un terme de suite.',
    category,
    subcategory: 'Modèles',
    keywords: ['indice', 'suite', 'terme'],
    synonyms: ['u n', 'x indice', 'terme de suite'],
    latex: 'u_{n}',
    template: {
      latex: '{{{base}}}_{{{index}}}',
      fields: [
        {
          id: 'base',
          label: 'Lettre',
          kind: 'math',
          defaultValue: 'u',
          placeholder: 'u'
        },
        {
          id: 'index',
          label: 'Indice',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        }
      ]
    }
  },
  {
    id: 'alg.root',
    name: 'Racine',
    description: 'Racine carrée, ou racine n-ième si un indice est renseigné.',
    category,
    subcategory: 'Modèles',
    keywords: ['racine', 'carree', 'cubique', 'radical', 'sqrt'],
    synonyms: ['racine carree', 'racine cubique', 'racine n ieme', 'radicande'],
    latex: '\\sqrt{5}',
    template: {
      latex: '\\sqrt[{{index}}]{{{radicand}}}',
      fields: [
        {
          id: 'radicand',
          label: 'Sous la racine',
          kind: 'math',
          defaultValue: '5',
          placeholder: '5'
        },
        {
          id: 'index',
          label: 'Indice (facultatif)',
          kind: 'math',
          defaultValue: '',
          placeholder: '3',
          optional: true
        }
      ],
      variants: [{ whenEmpty: 'index', latex: '\\sqrt{{{radicand}}}' }]
    }
  },
  {
    id: 'alg.abs',
    name: 'Valeur absolue',
    description: 'Valeur absolue d’une expression.',
    category,
    subcategory: 'Modèles',
    keywords: ['valeur absolue', 'module', 'barres'],
    synonyms: ['barres verticales', 'abs', 'module de x'],
    latex: '\\left|x\\right|',
    template: {
      latex: '\\left|{{value}}\\right|',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x-1'
        }
      ]
    }
  },
  {
    id: 'alg.parentheses',
    name: 'Parenthèses adaptatives',
    description: 'Parenthèses dont la taille suit l’expression.',
    category,
    subcategory: 'Délimiteurs',
    keywords: ['parentheses', 'delimiteur', 'grande parenthese'],
    synonyms: ['grandes parentheses'],
    latex: '\\left(x+1\\right)',
    template: {
      latex: '\\left({{value}}\\right)',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x+1',
          placeholder: 'x+1'
        }
      ]
    }
  },
  {
    id: 'alg.brackets',
    name: 'Crochets adaptatifs',
    description: 'Crochets dont la taille suit l’expression, aussi pour un intervalle.',
    category,
    subcategory: 'Délimiteurs',
    keywords: ['crochets', 'delimiteur', 'intervalle'],
    synonyms: ['grands crochets'],
    latex: '\\left[x+1\\right]',
    template: {
      latex: '\\left[{{value}}\\right]',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x+1',
          placeholder: 'x+1'
        }
      ]
    }
  },
  {
    id: 'alg.braces',
    name: 'Accolades adaptatives',
    description: 'Accolades dont la taille suit l’expression.',
    category,
    subcategory: 'Délimiteurs',
    keywords: ['accolades', 'delimiteur'],
    synonyms: ['grandes accolades'],
    latex: '\\left\\{x+1\\right\\}',
    template: {
      latex: '\\left\\{{{value}}\\right\\}',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x+1',
          placeholder: 'x+1'
        }
      ]
    }
  },
  {
    id: 'alg.floor',
    name: 'Partie entière',
    description: 'Partie entière inférieure.',
    category,
    subcategory: 'Délimiteurs',
    keywords: ['partie entiere', 'floor', 'plancher'],
    synonyms: ['arrondi inferieur'],
    latex: '\\lfloor x \\rfloor',
    template: {
      latex: '\\lfloor {{value}} \\rfloor',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'alg.ceil',
    name: 'Partie entière supérieure',
    description: 'Plus petit entier supérieur ou égal.',
    category,
    subcategory: 'Délimiteurs',
    keywords: ['partie entiere', 'ceil', 'plafond'],
    synonyms: ['arrondi superieur'],
    latex: '\\lceil x \\rceil',
    template: {
      latex: '\\lceil {{value}} \\rceil',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'alg.binomial',
    name: 'Coefficient binomial',
    description: 'Nombre de combinaisons de k parmi n.',
    category,
    subcategory: 'Modèles',
    keywords: ['binome', 'combinaison', 'parmi', 'coefficient', 'probabilites'],
    synonyms: ['k parmi n', 'combinaisons', 'binom'],
    latex: '\\binom{n}{k}',
    template: {
      latex: '\\binom{{{n}}}{{{k}}}',
      fields: [
        {
          id: 'n',
          label: 'n',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        },
        {
          id: 'k',
          label: 'k',
          kind: 'math',
          defaultValue: 'k',
          placeholder: 'k'
        }
      ]
    }
  },
  {
    id: 'alg.sum',
    name: 'Somme',
    description: 'Somme avec indice, bornes et terme général.',
    category,
    subcategory: 'Sommes et produits',
    keywords: ['somme', 'sigma', 'bornes', 'serie'],
    synonyms: ['grand sigma', 'somme de k', 'sum'],
    latex: '\\sum_{k=1}^{n} k',
    template: {
      latex: '\\sum_{{{index}}={{from}}}^{{{to}}} {{term}}',
      fields: [
        {
          id: 'index',
          label: 'Indice',
          kind: 'math',
          defaultValue: 'k',
          placeholder: 'k'
        },
        {
          id: 'from',
          label: 'De',
          kind: 'math',
          defaultValue: '1',
          placeholder: '1'
        },
        {
          id: 'to',
          label: 'À',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        },
        {
          id: 'term',
          label: 'Terme général',
          kind: 'math',
          defaultValue: 'k',
          placeholder: 'k^2'
        }
      ]
    }
  },
  {
    id: 'alg.product',
    name: 'Produit',
    description: 'Produit avec indice, bornes et terme général.',
    category,
    subcategory: 'Sommes et produits',
    keywords: ['produit', 'pi', 'bornes'],
    synonyms: ['grand pi', 'produit de k', 'prod'],
    latex: '\\prod_{k=1}^{n} k',
    template: {
      latex: '\\prod_{{{index}}={{from}}}^{{{to}}} {{term}}',
      fields: [
        {
          id: 'index',
          label: 'Indice',
          kind: 'math',
          defaultValue: 'k',
          placeholder: 'k'
        },
        {
          id: 'from',
          label: 'De',
          kind: 'math',
          defaultValue: '1',
          placeholder: '1'
        },
        {
          id: 'to',
          label: 'À',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        },
        {
          id: 'term',
          label: 'Terme général',
          kind: 'math',
          defaultValue: 'k',
          placeholder: 'k'
        }
      ]
    }
  },
  {
    id: 'alg.quadratic',
    name: 'Formule du second degré',
    description: 'Racines d’un trinôme à partir du discriminant.',
    category,
    subcategory: 'Modèles',
    keywords: ['second degre', 'discriminant', 'trinome', 'equation', 'racines'],
    synonyms: ['delta', 'formule quadratique'],
    latex: 'x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}'
  },
  {
    id: 'alg.system',
    name: 'Système d’équations',
    description: 'Deux équations réunies par une accolade.',
    category,
    subcategory: 'Modèles',
    keywords: ['systeme', 'equations', 'accolade'],
    synonyms: ['systeme lineaire', 'cases'],
    latex: '\\begin{cases}x+y=1\\\\x-y=3\\end{cases}',
    template: {
      latex: '\\begin{cases}{{first}}\\\\{{second}}\\end{cases}',
      fields: [
        {
          id: 'first',
          label: 'Première ligne',
          kind: 'math',
          defaultValue: 'x+y=1',
          placeholder: 'x+y=1'
        },
        {
          id: 'second',
          label: 'Deuxième ligne',
          kind: 'math',
          defaultValue: 'x-y=3',
          placeholder: 'x-y=3'
        }
      ]
    }
  },
  {
    id: 'alg.scientific',
    name: 'Écriture scientifique',
    description: 'Un nombre multiplié par une puissance de dix.',
    category,
    subcategory: 'Modèles',
    keywords: ['scientifique', 'puissance de dix', 'notation'],
    synonyms: ['fois dix puissance', '10 puissance'],
    latex: '3{,}2\\times10^{5}',
    template: {
      latex: '{{mantissa}}\\times10^{{{exponent}}}',
      fields: [
        {
          id: 'mantissa',
          label: 'Nombre',
          kind: 'math',
          defaultValue: '3{,}2',
          placeholder: '3{,}2'
        },
        {
          id: 'exponent',
          label: 'Exposant',
          kind: 'math',
          defaultValue: '5',
          placeholder: '5'
        }
      ]
    }
  },

  // Opérations
  symbol('plus', 'Plus', '+', '+', 'Opérations', 'Addition.', ['addition', 'plus', 'somme'], ['ajouter']),
  symbol(
    'minus',
    'Moins',
    '−',
    '-',
    'Opérations',
    'Soustraction, signe moins mathématique.',
    ['soustraction', 'moins', 'negatif'],
    ['enlever', 'tiret mathematique']
  ),
  symbol('plus-minus', 'Plus ou moins', '±', '\\pm', 'Opérations', 'Plus ou moins.', ['plus', 'moins', 'pm'], ['plus moins']),
  symbol('minus-plus', 'Moins ou plus', '∓', '\\mp', 'Opérations', 'Moins ou plus.', ['moins', 'plus', 'mp'], ['moins plus']),
  symbol(
    'times',
    'Multiplication',
    '×',
    '\\times',
    'Opérations',
    'Signe multiplié, en croix.',
    ['multiplication', 'fois', 'multiplier', 'croix'],
    ['multiplie par', 'produit']
  ),
  symbol(
    'cdot',
    'Point de multiplication',
    '⋅',
    '\\cdot',
    'Opérations',
    'Multiplication notée par un point médian.',
    ['multiplication', 'point', 'fois'],
    ['point median']
  ),
  symbol('division', 'Division', '÷', '\\div', 'Opérations', 'Signe divisé.', ['division', 'diviser', 'obelus'], ['divise par']),
  symbol(
    'slash',
    'Barre de fraction oblique',
    '∕',
    '/',
    'Opérations',
    'Division écrite en ligne.',
    ['division', 'barre', 'slash', 'oblique'],
    ['fraction en ligne']
  ),
  symbol('percent', 'Pourcentage', '%', '\\%', 'Opérations', 'Pour cent.', ['pourcentage', 'pour cent', 'taux'], ['pourcent']),
  symbol('permille', 'Pour mille', '‰', '‰', 'Opérations', 'Pour mille.', ['pour mille', 'taux'], ['pourmille']),
  symbol(
    'factorial',
    'Factorielle',
    '!',
    '!',
    'Opérations',
    'Factorielle : n! = 1 × 2 × … × n.',
    ['factorielle', 'point exclamation'],
    ['n factorielle']
  ),
  symbol(
    'sqrt-symbol',
    'Signe racine',
    '√',
    '\\surd',
    'Racines',
    'Le caractère racine seul.',
    ['racine', 'radical', 'carree'],
    ['symbole racine']
  ),
  symbol(
    'cbrt-symbol',
    'Signe racine cubique',
    '∛',
    '∛',
    'Racines',
    'Le caractère racine cubique seul.',
    ['racine', 'cubique', 'radical'],
    []
  ),
  symbol(
    'frt-symbol',
    'Signe racine quatrième',
    '∜',
    '∜',
    'Racines',
    'Le caractère racine quatrième seul.',
    ['racine', 'quatrieme', 'radical'],
    []
  ),
  symbol(
    'sq-char',
    'Exposant 2',
    '²',
    '^{2}',
    'Exposants',
    'Le caractère ² : un carré écrit en texte simple.',
    ['carre', 'exposant', 'puissance'],
    ['au carre', 'puissance deux']
  ),
  symbol(
    'cube-char',
    'Exposant 3',
    '³',
    '^{3}',
    'Exposants',
    'Le caractère ³ : un cube écrit en texte simple.',
    ['cube', 'exposant', 'puissance'],
    ['au cube', 'puissance trois']
  ),
  symbol('half', 'Un demi', '½', '\\frac{1}{2}', 'Fractions usuelles', 'Le caractère ½.', ['fraction', 'demi', 'moitie'], ['une demie']),
  symbol('third', 'Un tiers', '⅓', '\\frac{1}{3}', 'Fractions usuelles', 'Le caractère ⅓.', ['fraction', 'tiers'], []),
  symbol('quarter', 'Un quart', '¼', '\\frac{1}{4}', 'Fractions usuelles', 'Le caractère ¼.', ['fraction', 'quart'], []),
  symbol('three-quarters', 'Trois quarts', '¾', '\\frac{3}{4}', 'Fractions usuelles', 'Le caractère ¾.', ['fraction', 'trois quarts'], []),

  // Relations
  symbol('equal', 'Égal', '=', '=', 'Relations', 'Égalité.', ['egal', 'egalite', 'equation'], ['est egal a']),
  symbol(
    'not-equal',
    'Différent',
    '≠',
    '\\neq',
    'Relations',
    'Différent de.',
    ['different', 'pas egal', 'inegal'],
    ['n est pas egal', 'non egal']
  ),
  symbol(
    'approx',
    'Environ égal',
    '≈',
    '\\approx',
    'Relations',
    'Approximativement égal.',
    ['environ', 'approximation', 'presque egal'],
    ['a peu pres', 'arrondi', 'approx']
  ),
  symbol(
    'equiv',
    'Identique',
    '≡',
    '\\equiv',
    'Relations',
    'Identique à, congru à.',
    ['identique', 'congru', 'equivalent', 'modulo'],
    ['triple egal', 'congruence modulo']
  ),
  symbol(
    'defined',
    'Égal par définition',
    '≔',
    '\\coloneqq',
    'Relations',
    'Égal par définition.',
    ['definition', 'egal', 'deux points egal'],
    ['definie par']
  ),
  symbol(
    'proportional',
    'Proportionnel',
    '∝',
    '\\propto',
    'Relations',
    'Proportionnel à.',
    ['proportionnel', 'proportionnalite'],
    ['proportionnalite a']
  ),
  symbol(
    'less',
    'Inférieur',
    '<',
    '<',
    'Inégalités',
    'Strictement inférieur à.',
    ['inferieur', 'plus petit', 'inegalite'],
    ['strictement inferieur', 'plus petit que']
  ),
  symbol(
    'greater',
    'Supérieur',
    '>',
    '>',
    'Inégalités',
    'Strictement supérieur à.',
    ['superieur', 'plus grand', 'inegalite'],
    ['strictement superieur', 'plus grand que']
  ),
  symbol(
    'leq',
    'Inférieur ou égal',
    '≤',
    '\\leq',
    'Inégalités',
    'Inférieur ou égal à.',
    ['inferieur', 'plus petit', 'egal', 'inegalite'],
    ['plus petit ou egal', 'inferieur egal', 'moins ou egal', 'inf ou egal']
  ),
  symbol(
    'geq',
    'Supérieur ou égal',
    '≥',
    '\\geq',
    'Inégalités',
    'Supérieur ou égal à.',
    ['superieur', 'plus grand', 'egal', 'inegalite'],
    ['plus grand ou egal', 'superieur egal', 'sup ou egal']
  ),
  symbol(
    'leq-slant',
    'Inférieur ou égal incliné',
    '⩽',
    '\\leqslant',
    'Inégalités',
    'Variante française de ≤.',
    ['inferieur', 'egal', 'incline', 'francais'],
    ['inferieur egal francais']
  ),
  symbol(
    'geq-slant',
    'Supérieur ou égal incliné',
    '⩾',
    '\\geqslant',
    'Inégalités',
    'Variante française de ≥.',
    ['superieur', 'egal', 'incline', 'francais'],
    ['superieur egal francais']
  ),
  symbol('much-less', 'Très inférieur', '≪', '\\ll', 'Inégalités', 'Très inférieur à.', ['tres inferieur', 'beaucoup plus petit'], []),
  symbol('much-greater', 'Très supérieur', '≫', '\\gg', 'Inégalités', 'Très supérieur à.', ['tres superieur', 'beaucoup plus grand'], []),
  symbol('infinity', 'Infini', '∞', '\\infty', 'Nombres', 'Infini.', ['infini', 'infinity', 'huit couche'], ['plus l infini', 'sans fin']),
  symbol(
    'divides',
    'Divise',
    '∣',
    '\\mid',
    'Arithmétique',
    'a divise b.',
    ['divise', 'diviseur', 'barre verticale', 'arithmetique'],
    ['est un diviseur de', 'tel que']
  ),
  symbol('not-divides', 'Ne divise pas', '∤', '\\nmid', 'Arithmétique', 'a ne divise pas b.', ['divise', 'non', 'arithmetique'], []),
  {
    id: 'alg.modulo',
    name: 'Congruence modulo',
    description: 'a congru à b modulo n.',
    category,
    subcategory: 'Arithmétique',
    keywords: ['modulo', 'congruence', 'arithmetique', 'reste'],
    synonyms: ['a congru b', 'mod n'],
    latex: 'a \\equiv b \\pmod{n}',
    template: {
      latex: '{{a}} \\equiv {{b}} \\pmod{{{n}}}',
      fields: [
        {
          id: 'a',
          label: 'a',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'b',
          label: 'b',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        },
        {
          id: 'n',
          label: 'Modulo',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        }
      ]
    }
  },
  {
    id: 'alg.gcd',
    name: 'PGCD',
    description: 'Plus grand commun diviseur de deux nombres.',
    category,
    subcategory: 'Arithmétique',
    keywords: ['pgcd', 'diviseur', 'arithmetique'],
    synonyms: ['plus grand commun diviseur'],
    latex: '\\operatorname{PGCD}(a,b)',
    template: {
      latex: '\\operatorname{PGCD}({{a}},{{b}})',
      fields: [
        {
          id: 'a',
          label: 'a',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'b',
          label: 'b',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        }
      ]
    }
  },
  {
    id: 'alg.lcm',
    name: 'PPCM',
    description: 'Plus petit commun multiple de deux nombres.',
    category,
    subcategory: 'Arithmétique',
    keywords: ['ppcm', 'multiple', 'arithmetique'],
    synonyms: ['plus petit commun multiple'],
    latex: '\\operatorname{PPCM}(a,b)',
    template: {
      latex: '\\operatorname{PPCM}({{a}},{{b}})',
      fields: [
        {
          id: 'a',
          label: 'a',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'b',
          label: 'b',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        }
      ]
    }
  }
];
