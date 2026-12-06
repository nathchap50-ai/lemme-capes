---
notions: [rang-matrice]
origine: lemme
relecture: a-relire
---

## Définition du rang de $A\in\mathcal{M}_{n,p}(\mathbb{K})$ {#definition}
Le rang de la famille de ses colonnes : $\operatorname{rg}A=\dim\operatorname{Im}A$.

## Rang des lignes et rang des colonnes {#transposee}
Ils sont égaux : $\operatorname{rg}A^{\top}=\operatorname{rg}A$.

## Quelles opérations conservent le rang ? {#operations}
Les opérations élémentaires sur les lignes **et** sur les colonnes, et plus généralement la multiplication à gauche ou à droite par une matrice inversible.

## Rang d'une somme, rang d'un produit {#inegalites}
$\operatorname{rg}(A+B)\leq\operatorname{rg}A+\operatorname{rg}B$ et $\operatorname{rg}(AB)\leq\min(\operatorname{rg}A,\operatorname{rg}B)$ ; ce ne sont pas des égalités.

## Matrices de rang $1$ {#rang-1}
$\operatorname{rg}A=1$ si et seulement si $A=XY^{\top}$ avec $X\in\mathcal{M}_{n,1}(\mathbb{K})$ et $Y\in\mathcal{M}_{p,1}(\mathbb{K})$ non nulles.

## Rang et inversibilité {#inversible}
$A\in\mathcal{M}_n(\mathbb{K})$ est inversible si et seulement si $\operatorname{rg}A=n$.
