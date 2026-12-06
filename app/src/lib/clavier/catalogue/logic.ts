/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry } from '$lib/clavier/types';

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
    id: `log.${id}`,
    name,
    unicode,
    latex,
    subcategory,
    description,
    keywords,
    synonyms,
    category: 'logic'
  };
}

export const logic: CatalogEntry[] = [
  symbol(
    'forall',
    'Pour tout',
    '∀',
    '\\forall',
    'Quantificateurs',
    'Quantificateur universel.',
    ['pour tout', 'quantificateur', 'universel', 'quel que soit'],
    ['quelque soit', 'a a l envers', 'a renverse']
  ),
  symbol(
    'exists',
    'Il existe',
    '∃',
    '\\exists',
    'Quantificateurs',
    'Quantificateur existentiel.',
    ['il existe', 'quantificateur', 'existentiel'],
    ['e a l envers', 'e renverse', 'existe']
  ),
  symbol(
    'exists-unique',
    'Il existe un unique',
    '∃!',
    '\\exists!',
    'Quantificateurs',
    'Existence et unicité.',
    ['il existe', 'unique', 'unicite', 'quantificateur'],
    ['existe un seul']
  ),
  symbol(
    'not-exists',
    'Il n’existe pas',
    '∄',
    '\\nexists',
    'Quantificateurs',
    'Non-existence.',
    ['il n existe pas', 'non existence', 'quantificateur'],
    ['n existe pas']
  ),
  symbol('not', 'Non', '¬', '\\neg', 'Connecteurs', 'Négation logique.', ['non', 'negation', 'connecteur'], ['contraire', 'not logique']),
  symbol(
    'and',
    'Et',
    '∧',
    '\\land',
    'Connecteurs',
    'Conjonction logique.',
    ['et', 'conjonction', 'connecteur', 'wedge'],
    ['and logique', 'et logique']
  ),
  symbol(
    'or',
    'Ou',
    '∨',
    '\\lor',
    'Connecteurs',
    'Disjonction logique.',
    ['ou', 'disjonction', 'connecteur', 'vee'],
    ['or logique', 'ou logique']
  ),
  symbol(
    'xor',
    'Ou exclusif',
    '⊕',
    '\\oplus',
    'Connecteurs',
    'Disjonction exclusive, aussi somme directe.',
    ['ou exclusif', 'xor', 'somme directe'],
    ['plus entoure']
  ),
  symbol(
    'implies',
    'Implique',
    '⇒',
    '\\Rightarrow',
    'Implications',
    'Implication logique.',
    ['implique', 'implication', 'donc', 'double fleche'],
    ['alors', 'si alors', 'fleche double droite']
  ),
  symbol(
    'implied',
    'Est impliqué par',
    '⇐',
    '\\Leftarrow',
    'Implications',
    'Réciproque de l’implication.',
    ['implication', 'reciproque', 'double fleche'],
    ['fleche double gauche']
  ),
  symbol(
    'iff',
    'Équivalent à',
    '⇔',
    '\\Leftrightarrow',
    'Implications',
    'Équivalence logique.',
    ['equivalence', 'equivalent', 'si et seulement si', 'double fleche'],
    ['ssi', 'double fleche gauche droite', 'revient a']
  ),
  symbol(
    'not-implies',
    'N’implique pas',
    '⇏',
    '\\nRightarrow',
    'Implications',
    'L’implication n’est pas vraie.',
    ['n implique pas', 'implication', 'non'],
    []
  ),
  symbol(
    'therefore',
    'Donc',
    '∴',
    '\\therefore',
    'Démonstration',
    'Trois points en triangle : donc.',
    ['donc', 'par consequent', 'trois points', 'demonstration'],
    ['ainsi']
  ),
  symbol(
    'because',
    'Car',
    '∵',
    '\\because',
    'Démonstration',
    'Trois points en triangle inversé : car.',
    ['car', 'parce que', 'trois points', 'demonstration'],
    ['puisque']
  ),
  symbol(
    'qed',
    'Fin de démonstration',
    '∎',
    '\\blacksquare',
    'Démonstration',
    'Carré noir marquant la fin d’une preuve.',
    ['fin de demonstration', 'cqfd', 'qed', 'carre noir', 'preuve'],
    ['ce qu il fallait demontrer']
  ),
  symbol(
    'qed-open',
    'Fin de démonstration (carré vide)',
    '□',
    '\\square',
    'Démonstration',
    'Carré vide marquant la fin d’une preuve.',
    ['fin de demonstration', 'cqfd', 'carre vide', 'preuve'],
    []
  ),
  symbol(
    'turnstile',
    'Se déduit de',
    '⊢',
    '\\vdash',
    'Démonstration',
    'Déductible dans un système logique.',
    ['deduction', 'theoreme', 'thorn'],
    ['prouve']
  ),
  symbol(
    'models',
    'Modèle',
    '⊨',
    '\\models',
    'Démonstration',
    'Satisfaction, conséquence sémantique.',
    ['modele', 'satisfait', 'semantique'],
    []
  ),
  symbol('top', 'Vrai', '⊤', '\\top', 'Constantes', 'Constante logique vraie.', ['vrai', 'tautologie', 'constante'], []),
  symbol(
    'bot',
    'Faux',
    '⊥',
    '\\bot',
    'Constantes',
    'Constante logique fausse, ou contradiction.',
    ['faux', 'contradiction', 'absurde', 'constante'],
    []
  ),
  {
    id: 'log.such-that',
    name: 'Tel que',
    description: 'Formule avec quantificateur : pour tout x de E, on a P(x).',
    category: 'logic',
    subcategory: 'Quantificateurs',
    keywords: ['pour tout', 'tel que', 'quantificateur', 'proposition'],
    synonyms: ['quel que soit x', 'pour tout x appartenant'],
    latex: '\\forall x \\in \\mathbb{R},\\ P(x)',
    template: {
      latex: '\\forall {{element}} \\in {{set}},\\ {{property}}',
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
          id: 'property',
          label: 'Propriété',
          kind: 'math',
          defaultValue: 'P(x)',
          placeholder: 'x^2 >= 0'
        }
      ]
    }
  },
  {
    id: 'log.exists-formula',
    name: 'Il existe tel que',
    description: 'Formule avec quantificateur : il existe x de E tel que P(x).',
    category: 'logic',
    subcategory: 'Quantificateurs',
    keywords: ['il existe', 'tel que', 'quantificateur', 'proposition'],
    synonyms: ['existe x tel que'],
    latex: '\\exists x \\in \\mathbb{R},\\ P(x)',
    template: {
      latex: '\\exists {{element}} \\in {{set}},\\ {{property}}',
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
          id: 'property',
          label: 'Propriété',
          kind: 'math',
          defaultValue: 'P(x)',
          placeholder: 'x > 0'
        }
      ]
    }
  }
];
