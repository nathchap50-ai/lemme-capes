---
id: groupe-symetrique
titre: "Groupe symétrique : cycles et signature"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupes-sous-groupes]]", "[[applications-injections-surjections]]"]
ouvre_sur: ["[[actions-de-groupes]]", "[[determinant]]"]
voir_aussi: ["[[determinant]]", "[[morphismes-groupes]]", "[[ordre-element-lagrange]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $n \in \mathbb{N}^*$, le **groupe symétrique** $S_n$ (aussi noté $\mathfrak{S}_n$) est l'ensemble des bijections de $\llbracket 1, n \rrbracket$ dans lui-même, muni de la composition. Ses éléments sont les **permutations** ; $|S_n| = n!$.

Pour $2 \leq p \leq n$ et $a_1, \dots, a_p$ distincts, le **cycle** $(a_1\ a_2\ \cdots\ a_p)$ envoie $a_i$ sur $a_{i+1}$ ($i < p$), $a_p$ sur $a_1$, et fixe les autres éléments ; $p$ est sa **longueur**. Une **transposition** est un cycle de longueur $2$.

## Énoncé

1. **Décomposition en cycles.** Toute permutation se décompose en produit de cycles à supports disjoints, de façon unique à l'ordre près ; ces cycles commutent. L'ordre de la permutation est le PPCM des longueurs.
2. **Transpositions.** Toute permutation est un produit de transpositions (non unique) : $(a_1\ \cdots\ a_p) = (a_1\ a_2)(a_2\ a_3)\cdots(a_{p-1}\ a_p)$.
3. **Signature.** Il existe un unique morphisme $\varepsilon : S_n \to (\{-1, 1\}, \times)$ ($n \geq 2$) qui vaut $-1$ sur les transpositions. Un $p$-cycle a pour signature $(-1)^{p-1}$ ; $\varepsilon(\sigma) = (-1)^{\text{nombre d'inversions de } \sigma}$.
4. Le noyau de $\varepsilon$ est le **groupe alterné** $A_n$, de cardinal $n!/2$ pour $n \geq 2$.

## Exemples et contre-exemples

- $\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 3 & 5 & 1 & 6 & 4 & 2 \end{pmatrix} = (1\ 3)(2\ 5\ 4\ 6)$ : ordre $\operatorname{ppcm}(2, 4) = 4$, signature $(-1) \times (-1)^3 = 1$.
- $S_n$ n'est pas commutatif pour $n \geq 3$ : $(1\ 2)(2\ 3) = (1\ 2\ 3)$ mais $(2\ 3)(1\ 2) = (1\ 3\ 2)$ (composition de droite à gauche).
- Des cycles non disjoints ne commutent pas en général, et l'ordre d'un produit n'est pas le PPCM des ordres : $(1\ 2)(2\ 3)$ est d'ordre $3$.

## Erreurs classiques

- Lire un produit de cycles de gauche à droite au lieu de droite à gauche (convention de la composition).
- Donner à un $p$-cycle la signature $(-1)^p$.
- Appliquer la règle du PPCM à des cycles non disjoints.

## À l'oral

Bac+3 et bac+5 : au programme (« Groupes symétriques »). La signature intervient dans la définition du [[determinant]] ; en leçon 01 (dénombrements), $|S_n| = n!$ ; les permutations des sommets d'une figure font le lien avec les [[actions-de-groupes]].
