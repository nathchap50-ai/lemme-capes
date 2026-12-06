---
notions: [bases-orthonormees]
origine: lemme
relecture: a-relire
---

## Famille orthogonale et liberté {#libre}
Une famille orthogonale de vecteurs **non nuls** est libre.

## Procédé de Gram-Schmidt {#gram-schmidt}
À partir de $(u_1,\dots,u_n)$ libre : $v_k=u_k-\sum_{i<k}\langle u_k,e_i\rangle e_i$, puis $e_k=\frac{v_k}{\|v_k\|}$. On a $\mathrm{Vect}(e_1,\dots,e_k)=\mathrm{Vect}(u_1,\dots,u_k)$.

## Coordonnées et produit scalaire en base orthonormée {#coordonnees}
$x=\sum\langle x,e_i\rangle e_i$, $\langle x,y\rangle=\sum x_iy_i$ et $\|x\|^2=\sum x_i^2$.

## Supplémentaire orthogonal {#supplementaire}
Si $F$ est de dimension finie, $E=F\oplus F^\perp$ et $(F^\perp)^\perp=F$. Si $E$ est euclidien, $\dim F^\perp=\dim E-\dim F$.

## Une base orthogonale est-elle orthonormée ? {#normalisation}
Non : dans $\mathbb{R}^2$ muni de $2x_1y_1+x_2y_2$, la base canonique est orthogonale, mais $\|(1,0)\|=\sqrt2$.
