/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

const category = 'analysis' as const;

export const analysis: CatalogEntry[] = [
  {
    id: 'ana.limit',
    name: 'Limite',
    description: 'Limite d’une fonction ou d’une suite.',
    category,
    subcategory: 'Limites',
    keywords: ['limite', 'tend vers', 'lim', 'convergence'],
    synonyms: ['limite quand x tend vers', 'tend vers'],
    latex: '\\lim_{x \\to +\\infty} f(x)',
    template: {
      latex: '\\lim_{{{variable}} \\to {{target}}} {{expression}}',
      fields: [
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'target',
          label: 'Tend vers',
          kind: 'math',
          defaultValue: '+\\infty',
          placeholder: '+infini'
        },
        {
          id: 'expression',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'f(x)',
          placeholder: 'f(x)'
        }
      ]
    }
  },
  {
    id: 'ana.limit-value',
    name: 'Limite égale à',
    description: 'Limite avec sa valeur.',
    category,
    subcategory: 'Limites',
    keywords: ['limite', 'valeur', 'egal'],
    synonyms: ['limite vaut'],
    latex: '\\lim_{x \\to 0} f(x) = \\ell',
    template: {
      latex: '\\lim_{{{variable}} \\to {{target}}} {{expression}} = {{value}}',
      fields: [
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'target',
          label: 'Tend vers',
          kind: 'math',
          defaultValue: '0',
          placeholder: '0'
        },
        {
          id: 'expression',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'f(x)',
          placeholder: 'f(x)'
        },
        {
          id: 'value',
          label: 'Valeur',
          kind: 'math',
          defaultValue: '\\ell',
          placeholder: '0'
        }
      ]
    }
  },
  {
    id: 'ana.tends-to',
    name: 'Tend vers',
    description: 'Flèche de convergence.',
    category,
    subcategory: 'Limites',
    keywords: ['tend vers', 'fleche', 'convergence', 'limite'],
    synonyms: ['converge vers', 'va vers'],
    unicode: '→',
    latex: '\\to'
  },
  {
    id: 'ana.converges',
    name: 'Convergence d’une suite',
    description: 'La suite converge vers une limite quand n tend vers l’infini.',
    category,
    subcategory: 'Limites',
    keywords: ['convergence', 'suite', 'fleche', 'tend vers'],
    synonyms: ['u n tend vers l', 'flèche avec n infini'],
    latex: 'u_{n} \\xrightarrow[n \\to +\\infty]{} \\ell',
    template: {
      latex: '{{sequence}} \\xrightarrow[n \\to +\\infty]{} {{limit}}',
      fields: [
        {
          id: 'sequence',
          label: 'Suite',
          kind: 'math',
          defaultValue: 'u_{n}',
          placeholder: 'u_n'
        },
        {
          id: 'limit',
          label: 'Limite',
          kind: 'math',
          defaultValue: '\\ell',
          placeholder: '0'
        }
      ]
    }
  },
  {
    id: 'ana.maps-to',
    name: 'Associe à',
    description: 'Flèche d’une fonction : x ↦ f(x).',
    category,
    subcategory: 'Fonctions',
    keywords: ['fonction', 'associe', 'fleche', 'image'],
    synonyms: ['x donne f de x', 'maps to'],
    unicode: '↦',
    latex: '\\mapsto'
  },
  {
    id: 'ana.function',
    name: 'Fonction avec image',
    description: 'Définition d’une fonction : f : x ↦ f(x).',
    category,
    subcategory: 'Fonctions',
    keywords: ['fonction', 'definition', 'associe', 'image'],
    synonyms: ['f de x', 'f deux points x'],
    latex: 'f : x \\mapsto x^{2}',
    template: {
      latex: '{{name}} : {{variable}} \\mapsto {{image}}',
      fields: [
        {
          id: 'name',
          label: 'Nom',
          kind: 'text',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'image',
          label: 'Image',
          kind: 'math',
          defaultValue: 'x^{2}',
          placeholder: 'x^2'
        }
      ]
    }
  },
  {
    id: 'ana.function-domain',
    name: 'Fonction d’un ensemble dans un autre',
    description: 'Fonction de l’ensemble de départ vers l’ensemble d’arrivée.',
    category,
    subcategory: 'Fonctions',
    keywords: ['fonction', 'ensemble', 'depart', 'arrivee', 'domaine'],
    synonyms: ['f de r dans r', 'application'],
    latex: 'f : \\mathbb{R} \\to \\mathbb{R}',
    template: {
      latex: '{{name}} : {{from}} \\to {{to}}',
      fields: [
        {
          id: 'name',
          label: 'Nom',
          kind: 'text',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'from',
          label: 'Départ',
          kind: 'math',
          defaultValue: '\\mathbb{R}',
          placeholder: '\\mathbb{R}'
        },
        {
          id: 'to',
          label: 'Arrivée',
          kind: 'math',
          defaultValue: '\\mathbb{R}',
          placeholder: '\\mathbb{R}'
        }
      ]
    }
  },
  {
    id: 'ana.composition',
    name: 'Composée',
    description: 'Composition de fonctions.',
    category,
    subcategory: 'Fonctions',
    keywords: ['composee', 'composition', 'rond', 'fonction'],
    synonyms: ['f rond g'],
    unicode: '∘',
    latex: '\\circ'
  },
  {
    id: 'ana.derivative-prime',
    name: 'Dérivée (prime)',
    description: 'Dérivée notée avec un prime.',
    category,
    subcategory: 'Dérivées',
    keywords: ['derivee', 'prime', 'fonction'],
    synonyms: ['f prime', 'f prime de x'],
    latex: "f'(x)",
    template: {
      latex: "{{function}}'({{variable}})",
      fields: [
        {
          id: 'function',
          label: 'Fonction',
          kind: 'text',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.derivative-second',
    name: 'Dérivée seconde (prime)',
    description: 'Dérivée seconde notée avec deux primes.',
    category,
    subcategory: 'Dérivées',
    keywords: ['derivee', 'seconde', 'prime', 'fonction'],
    synonyms: ['f seconde', 'f double prime'],
    latex: "f''(x)",
    template: {
      latex: "{{function}}''({{variable}})",
      fields: [
        {
          id: 'function',
          label: 'Fonction',
          kind: 'text',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.derivative',
    name: 'Dérivée (Leibniz)',
    description: 'Dérivée écrite sous forme de fraction.',
    category,
    subcategory: 'Dérivées',
    keywords: ['derivee', 'leibniz', 'differentielle', 'dy dx'],
    synonyms: ['df sur dx', 'dy sur dx'],
    latex: '\\frac{\\mathrm{d}f}{\\mathrm{d}x}',
    template: {
      latex: '\\frac{\\mathrm{d}{{function}}}{\\mathrm{d}{{variable}}}',
      fields: [
        {
          id: 'function',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.derivative-n',
    name: 'Dérivée d’ordre n',
    description: 'Dérivée d’ordre supérieur, en notation de Leibniz.',
    category,
    subcategory: 'Dérivées',
    keywords: ['derivee', 'ordre', 'seconde', 'leibniz'],
    synonyms: ['d2f sur dx2', 'derivee nieme'],
    latex: '\\frac{\\mathrm{d}^{2}f}{\\mathrm{d}x^{2}}',
    template: {
      latex: '\\frac{\\mathrm{d}^{{{order}}}{{function}}}{\\mathrm{d}{{variable}}^{{{order}}}}',
      fields: [
        {
          id: 'function',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'order',
          label: 'Ordre',
          kind: 'math',
          defaultValue: '2',
          placeholder: '2'
        }
      ]
    }
  },
  {
    id: 'ana.partial',
    name: 'Dérivée partielle',
    description: 'Dérivée partielle d’une fonction de plusieurs variables.',
    category,
    subcategory: 'Dérivées',
    keywords: ['derivee', 'partielle', 'd rond'],
    synonyms: ['d rond f sur d rond x'],
    latex: '\\frac{\\partial f}{\\partial x}',
    template: {
      latex: '\\frac{\\partial {{function}}}{\\partial {{variable}}}',
      fields: [
        {
          id: 'function',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.partial-symbol',
    name: 'd rond',
    description: 'Symbole de la dérivée partielle.',
    category,
    subcategory: 'Dérivées',
    keywords: ['partielle', 'd rond', 'derivee'],
    synonyms: ['delta rond', 'partial'],
    unicode: '∂',
    latex: '\\partial'
  },
  {
    id: 'ana.nabla',
    name: 'Nabla',
    description: 'Opérateur nabla, pour le gradient.',
    category,
    subcategory: 'Dérivées',
    keywords: ['nabla', 'gradient', 'del', 'operateur'],
    synonyms: ['triangle inverse'],
    unicode: '∇',
    latex: '\\nabla'
  },
  {
    id: 'ana.integral-symbol',
    name: 'Signe intégrale',
    description: 'Le caractère intégrale seul.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'symbole', 'primitive'],
    synonyms: ['s allonge'],
    unicode: '∫',
    latex: '\\int'
  },
  {
    id: 'ana.integral',
    name: 'Intégrale définie',
    description: 'Intégrale entre deux bornes.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'bornes', 'definie', 'aire'],
    synonyms: ['integrale de a a b', 'integrale de f', 'int'],
    latex: '\\int_{a}^{b} f(x)\\,\\mathrm{d}x',
    template: {
      latex: '\\int_{{{from}}}^{{{to}}} {{integrand}}\\,\\mathrm{d}{{variable}}',
      fields: [
        {
          id: 'from',
          label: 'De',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'to',
          label: 'À',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        },
        {
          id: 'integrand',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f(x)',
          placeholder: 'f(x)'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.integral-indefinite',
    name: 'Intégrale indéfinie',
    description: 'Primitive, sans bornes.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'primitive', 'indefinie'],
    synonyms: ['sans bornes'],
    latex: '\\int f(x)\\,\\mathrm{d}x',
    template: {
      latex: '\\int {{integrand}}\\,\\mathrm{d}{{variable}}',
      fields: [
        {
          id: 'integrand',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f(x)',
          placeholder: 'f(x)'
        },
        {
          id: 'variable',
          label: 'Variable',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.integral-double',
    name: 'Intégrale double',
    description: 'Intégrale double sur un domaine.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'double', 'multiple', 'domaine'],
    synonyms: ['integrale multiple', 'iint'],
    latex: '\\iint_{D} f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y',
    template: {
      latex: '\\iint_{{{domain}}} {{integrand}}\\,\\mathrm{d}x\\,\\mathrm{d}y',
      fields: [
        {
          id: 'domain',
          label: 'Domaine',
          kind: 'math',
          defaultValue: 'D',
          placeholder: 'D'
        },
        {
          id: 'integrand',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f(x,y)',
          placeholder: 'f(x,y)'
        }
      ]
    }
  },
  {
    id: 'ana.integral-triple',
    name: 'Intégrale triple',
    description: 'Intégrale triple sur un volume.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'triple', 'multiple', 'volume'],
    synonyms: ['iiint'],
    latex: '\\iiint_{V} f\\,\\mathrm{d}V',
    template: {
      latex: '\\iiint_{{{domain}}} {{integrand}}\\,\\mathrm{d}V',
      fields: [
        {
          id: 'domain',
          label: 'Domaine',
          kind: 'math',
          defaultValue: 'V',
          placeholder: 'V'
        },
        {
          id: 'integrand',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f',
          placeholder: 'f'
        }
      ]
    }
  },
  {
    id: 'ana.double-integral-symbol',
    name: 'Signe intégrale double',
    description: 'Le caractère intégrale double seul.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'double', 'symbole'],
    synonyms: [],
    unicode: '∬',
    latex: '\\iint'
  },
  {
    id: 'ana.triple-integral-symbol',
    name: 'Signe intégrale triple',
    description: 'Le caractère intégrale triple seul.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'triple', 'symbole'],
    synonyms: [],
    unicode: '∭',
    latex: '\\iiint'
  },
  {
    id: 'ana.contour-integral',
    name: 'Intégrale curviligne',
    description: 'Intégrale sur un contour fermé.',
    category,
    subcategory: 'Intégrales',
    keywords: ['integrale', 'contour', 'curviligne', 'fermee'],
    synonyms: ['oint'],
    unicode: '∮',
    latex: '\\oint'
  },
  {
    id: 'ana.bracket-eval',
    name: 'Crochet d’évaluation',
    description: 'Primitive évaluée entre deux bornes.',
    category,
    subcategory: 'Intégrales',
    keywords: ['crochet', 'primitive', 'evaluation', 'bornes'],
    synonyms: ['f de a a b', 'grand f entre a et b'],
    latex: '\\left[F(x)\\right]_{a}^{b}',
    template: {
      latex: '\\left[{{expression}}\\right]_{{{from}}}^{{{to}}}',
      fields: [
        {
          id: 'expression',
          label: 'Primitive',
          kind: 'math',
          defaultValue: 'F(x)',
          placeholder: 'F(x)'
        },
        {
          id: 'from',
          label: 'De',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'to',
          label: 'À',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        }
      ]
    }
  },
  {
    id: 'ana.sum-symbol',
    name: 'Signe somme',
    description: 'Le caractère grand sigma seul.',
    category,
    subcategory: 'Sommes et produits',
    keywords: ['somme', 'sigma', 'symbole'],
    synonyms: ['grand sigma'],
    unicode: '∑',
    latex: '\\sum'
  },
  {
    id: 'ana.product-symbol',
    name: 'Signe produit',
    description: 'Le caractère grand pi seul.',
    category,
    subcategory: 'Sommes et produits',
    keywords: ['produit', 'pi', 'symbole'],
    synonyms: ['grand pi'],
    unicode: '∏',
    latex: '\\prod'
  },
  {
    id: 'ana.series',
    name: 'Série',
    description: 'Somme infinie à partir d’un rang.',
    category,
    subcategory: 'Sommes et produits',
    keywords: ['serie', 'somme', 'infinie'],
    synonyms: ['somme infinie', 'somme de n egal 0 a l infini'],
    latex: '\\sum_{n=0}^{+\\infty} u_{n}',
    template: {
      latex: '\\sum_{n={{from}}}^{+\\infty} {{term}}',
      fields: [
        {
          id: 'from',
          label: 'Premier rang',
          kind: 'math',
          defaultValue: '0',
          placeholder: '0'
        },
        {
          id: 'term',
          label: 'Terme général',
          kind: 'math',
          defaultValue: 'u_{n}',
          placeholder: 'u_n'
        }
      ]
    }
  },
  {
    id: 'ana.exp',
    name: 'Exponentielle',
    description: 'Exponentielle d’une expression.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['exponentielle', 'exp', 'e puissance'],
    synonyms: ['e de x', 'e puissance x'],
    latex: '\\mathrm{e}^{x}',
    template: {
      latex: '\\mathrm{e}^{{{exponent}}}',
      fields: [
        {
          id: 'exponent',
          label: 'Exposant',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.ln',
    name: 'Logarithme népérien',
    description: 'Logarithme népérien.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['logarithme', 'neperien', 'ln'],
    synonyms: ['log naturel', 'ln de x'],
    latex: '\\ln(x)',
    template: {
      latex: '\\ln({{value}})',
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
    id: 'ana.log',
    name: 'Logarithme',
    description: 'Logarithme, avec une base facultative.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['logarithme', 'log', 'base'],
    synonyms: ['log base 10', 'logarithme decimal'],
    latex: '\\log_{10}(x)',
    template: {
      latex: '\\log_{{{base}}}({{value}})',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        },
        {
          id: 'base',
          label: 'Base (facultatif)',
          kind: 'math',
          defaultValue: '10',
          placeholder: '10',
          optional: true
        }
      ],
      variants: [{ whenEmpty: 'base', latex: '\\log({{value}})' }]
    }
  },
  {
    id: 'ana.sin',
    name: 'Sinus',
    description: 'Sinus d’un angle.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['sinus', 'sin', 'trigonometrie'],
    synonyms: ['sin x'],
    latex: '\\sin(x)',
    template: {
      latex: '\\sin({{value}})',
      fields: [
        {
          id: 'value',
          label: 'Angle',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.cos',
    name: 'Cosinus',
    description: 'Cosinus d’un angle.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['cosinus', 'cos', 'trigonometrie'],
    synonyms: ['cos x'],
    latex: '\\cos(x)',
    template: {
      latex: '\\cos({{value}})',
      fields: [
        {
          id: 'value',
          label: 'Angle',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.tan',
    name: 'Tangente',
    description: 'Tangente d’un angle.',
    category,
    subcategory: 'Fonctions usuelles',
    keywords: ['tangente', 'tan', 'trigonometrie'],
    synonyms: ['tan x'],
    latex: '\\tan(x)',
    template: {
      latex: '\\tan({{value}})',
      fields: [
        {
          id: 'value',
          label: 'Angle',
          kind: 'math',
          defaultValue: 'x',
          placeholder: 'x'
        }
      ]
    }
  },
  {
    id: 'ana.interval-closed',
    name: 'Intervalle fermé',
    description: 'Intervalle avec notation française à crochets.',
    category,
    subcategory: 'Intervalles',
    keywords: ['intervalle', 'ferme', 'crochets', 'bornes'],
    synonyms: ['entre a et b', 'a b crochets'],
    latex: '[a\\,;b]',
    template: {
      latex: '[{{from}}\\,;{{to}}]',
      fields: [
        {
          id: 'from',
          label: 'Borne inférieure',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'to',
          label: 'Borne supérieure',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        }
      ]
    }
  },
  {
    id: 'ana.interval-open',
    name: 'Intervalle ouvert',
    description: 'Intervalle ouvert, notation française à crochets inversés.',
    category,
    subcategory: 'Intervalles',
    keywords: ['intervalle', 'ouvert', 'crochets', 'bornes'],
    synonyms: ['crochets inverses'],
    latex: ']a\\,;b[',
    template: {
      latex: ']{{from}}\\,;{{to}}[',
      fields: [
        {
          id: 'from',
          label: 'Borne inférieure',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'to',
          label: 'Borne supérieure',
          kind: 'math',
          defaultValue: 'b',
          placeholder: 'b'
        }
      ]
    }
  },
  {
    id: 'ana.little-o',
    name: 'Petit o',
    description: 'Négligeable devant, en notation de Landau.',
    category,
    subcategory: 'Comparaison',
    keywords: ['petit o', 'landau', 'negligeable'],
    synonyms: ['o de x', 'negligeable devant'],
    latex: 'o(x)',
    template: {
      latex: 'o({{value}})',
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
    id: 'ana.big-o',
    name: 'Grand O',
    description: 'Dominé par, en notation de Landau.',
    category,
    subcategory: 'Comparaison',
    keywords: ['grand o', 'landau', 'domine', 'complexite'],
    synonyms: ['o de n', 'domine par'],
    latex: 'O(n)',
    template: {
      latex: 'O({{value}})',
      fields: [
        {
          id: 'value',
          label: 'Expression',
          kind: 'math',
          defaultValue: 'n',
          placeholder: 'n'
        }
      ]
    }
  },
  {
    id: 'ana.equivalent',
    name: 'Équivalent à (fonctions)',
    description: 'Deux fonctions équivalentes au voisinage d’un point.',
    category,
    subcategory: 'Comparaison',
    keywords: ['equivalent', 'tilde', 'voisinage'],
    synonyms: ['equivalente a'],
    latex: 'f \\underset{a}{\\sim} g',
    template: {
      latex: '{{left}} \\underset{{{point}}}{\\sim} {{right}}',
      fields: [
        {
          id: 'left',
          label: 'Fonction',
          kind: 'math',
          defaultValue: 'f',
          placeholder: 'f'
        },
        {
          id: 'point',
          label: 'Au voisinage de',
          kind: 'math',
          defaultValue: 'a',
          placeholder: 'a'
        },
        {
          id: 'right',
          label: 'Équivalent',
          kind: 'math',
          defaultValue: 'g',
          placeholder: 'g'
        }
      ]
    }
  }
];
