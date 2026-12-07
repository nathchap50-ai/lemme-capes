---
notions: [matrices-inversibles]
origine: lemme
relecture: a-relire
---

## Définition d'une matrice inversible {#definition}
$A\in\mathcal{M}_n(\mathbb{K})$ est inversible s'il existe $B$ avec $AB=BA=I_n$. Pour des matrices carrées, $AB=I_n$ suffit : on a alors aussi $BA=I_n$.

## Critères d'inversibilité de $A\in\mathcal{M}_n(\mathbb{K})$ {#criteres}
$AX=0\Rightarrow X=0$ ; $AX=Y$ a une unique solution pour tout $Y$ ; le pivot de Gauss donne $n$ pivots ; il existe $B$ avec $AB=I_n$. (Plus loin : $\operatorname{rg}A=n$, $\det A\neq 0$.)

## Inverse d'une matrice $2\times 2$ {#inverse-2}
Si $ad-bc\neq 0$ : $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.

## Inverse d'un produit {#produit}
$(AB)^{-1}=B^{-1}A^{-1}$ : l'ordre s'inverse.

## Une somme de matrices inversibles est-elle inversible ? {#somme}
Non : $I_n+(-I_n)=0$.

## Utiliser un polynôme annulateur pour inverser {#polynome}
Si $A^2-3A+2I_n=0$, alors $A\cdot\frac{3I_n-A}{2}=I_n$, donc $A^{-1}=\frac{3I_n-A}{2}$.
