---
notions: [trace]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Définition de la trace d'une matrice carrée {#definition}
$\operatorname{tr}A=\sum_{i=1}^{n}a_{ii}$ : la somme des coefficients diagonaux. C'est une forme linéaire sur $\mathcal{M}_n(\mathbb{K})$.

## Trace d'un produit {#produit}
Pour $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,n}(\mathbb{K})$ : $\operatorname{tr}(AB)=\operatorname{tr}(BA)=\sum_{i,k}a_{ik}b_{ki}$. Pour trois facteurs, seules les permutations circulaires sont permises.

## Pourquoi la trace d'un endomorphisme est-elle bien définie ? {#endomorphisme}
Deux matrices de $f$ sont semblables, et $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$.

## Trace et valeurs propres {#valeurs-propres}
Avec le polynôme caractéristique (notion suivante) : $\chi_A=X^n-(\operatorname{tr}A)X^{n-1}+\dots+(-1)^n\det A$. Sur $\mathbb{C}$, $\operatorname{tr}A$ est la somme des valeurs propres comptées avec multiplicité.

## Trace d'un projecteur {#projecteur}
Elle est égale à son rang : dans une base adaptée à $\operatorname{Im}p\oplus\operatorname{Ker}p$, sa matrice est $\operatorname{diag}(1,\dots,1,0,\dots,0)$.
