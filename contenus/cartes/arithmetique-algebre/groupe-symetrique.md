---
notions: [groupe-symetrique]
origine: lemme
relecture: a-relire
---

## Qu'est-ce que $S_n$, et quel est son cardinal ? {#definition}
Le groupe des bijections de $\llbracket 1, n \rrbracket$ dans lui-même, muni de la composition ; $|S_n| = n!$.

## Décomposition en cycles {#cycles}
Toute permutation est un produit de cycles à supports disjoints, unique à l'ordre près ; ces cycles commutent.

## Ordre d'une permutation décomposée en cycles disjoints {#ordre}
Le PPCM des longueurs des cycles. Faux pour des cycles non disjoints : $(1\ 2)(2\ 3) = (1\ 2\ 3)$ est d'ordre $3$.

## Signature d'un cycle de longueur $p$ {#signature-cycle}
$(-1)^{p-1}$, car $(a_1\ \cdots\ a_p) = (a_1\ a_2)(a_2\ a_3)\cdots(a_{p-1}\ a_p)$ est un produit de $p - 1$ transpositions.

## Dans quel sens lit-on $\sigma\tau$ ? {#composition}
$\sigma\tau = \sigma \circ \tau$ : on applique d'abord $\tau$. Ainsi $(1\ 2)(2\ 3) = (1\ 2\ 3)$ et $(2\ 3)(1\ 2) = (1\ 3\ 2)$.

## Qu'est-ce que le groupe alterné $A_n$ ? {#alterne}
Le noyau de la signature $\varepsilon : S_n \to \{-1, 1\}$ ; pour $n \geq 2$, il a $n!/2$ éléments.
