---
notions: [transposition]
origine: lemme
relecture: a-relire
---

## Transposée d'un produit {#produit}
$(AB)^{\top}=B^{\top}A^{\top}$ : l'ordre s'inverse.

## Transposée de l'inverse {#inverse}
Si $A$ est inversible, $A^{\top}$ l'est et $(A^{\top})^{-1}=(A^{-1})^{\top}$.

## Qu'est-ce que la transposition conserve ? {#invariants}
Pour une matrice carrée, la diagonale (donc la somme des coefficients diagonaux) et l'inversibilité. Plus loin : le rang et le déterminant ($\operatorname{rg}A^{\top}=\operatorname{rg}A$, $\det A^{\top}=\det A$).

## Décomposition en parties symétrique et antisymétrique {#decomposition}
$A=\frac{A+A^{\top}}{2}+\frac{A-A^{\top}}{2}$, et c'est la seule écriture symétrique + antisymétrique : si $A=S+T$, alors $A^{\top}=S-T$. (Plus loin : $\mathcal{M}_n=\mathcal{S}_n\oplus\mathcal{A}_n$, de dimensions $\frac{n(n+1)}{2}$ et $\frac{n(n-1)}{2}$.)

## Le produit de deux matrices symétriques est-il symétrique ? {#produit-symetriques}
Seulement si elles commutent, car $(AB)^{\top}=BA$.

## Diagonale d'une matrice antisymétrique {#antisymetrique}
Elle est nulle : $a_{ii}=-a_{ii}$ donne $a_{ii}=0$ (sur $\mathbb{R}$ ou $\mathbb{C}$).
