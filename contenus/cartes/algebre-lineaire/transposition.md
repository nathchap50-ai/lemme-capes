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
Le rang, le déterminant et la trace (pour une matrice carrée) : $\operatorname{rg}A^{\top}=\operatorname{rg}A$, $\det A^{\top}=\det A$, $\operatorname{tr}A^{\top}=\operatorname{tr}A$.

## Décomposition en parties symétrique et antisymétrique {#decomposition}
$A=\frac{A+A^{\top}}{2}+\frac{A-A^{\top}}{2}$ ; $\mathcal{M}_n(\mathbb{K})=\mathcal{S}_n(\mathbb{K})\oplus\mathcal{A}_n(\mathbb{K})$, de dimensions $\frac{n(n+1)}{2}$ et $\frac{n(n-1)}{2}$.

## Le produit de deux matrices symétriques est-il symétrique ? {#produit-symetriques}
Seulement si elles commutent, car $(AB)^{\top}=BA$.

## Diagonale d'une matrice antisymétrique {#antisymetrique}
Elle est nulle : $a_{ii}=-a_{ii}$ donne $a_{ii}=0$ (sur $\mathbb{R}$ ou $\mathbb{C}$).
