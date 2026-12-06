---
notions: [isometries-vectorielles]
origine: lemme
relecture: a-relire
---

## Caractérisations d'une isométrie vectorielle {#caracterisations}
$f$ conserve la norme, ou le produit scalaire, ou envoie une base orthonormée sur une base orthonormée, ou a une matrice orthogonale en base orthonormée.

## Matrice orthogonale {#matrice}
${}^tAA=I_n$ : ses colonnes (ou ses lignes) forment une base orthonormée. Alors $A^{-1}={}^tA$ et $\det A=\pm1$.

## Une matrice de déterminant $1$ est-elle orthogonale ? {#determinant}
Non : $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ est de déterminant $1$ sans être orthogonale.

## Valeurs propres réelles d'une isométrie {#valeurs-propres}
Seulement $1$ et $-1$, car $\|f(x)\|=\|x\|$.

## Sous-espaces stables {#stabilite}
Si $F$ est stable par $f\in O(E)$, alors $F^\perp$ l'est aussi.

## Quand une symétrie est-elle une isométrie ? {#symetries}
Si et seulement si elle est orthogonale : $\ker(s-\mathrm{id})\perp\ker(s+\mathrm{id})$.
