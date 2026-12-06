---
notions: [determinant]
origine: lemme
relecture: a-relire
---

## Déterminant d'un produit {#multiplicativite}
$\det(AB)=\det A\,\det B$ ; en particulier $\det(AB)=\det(BA)$ même si $AB\neq BA$.

## Que vaut $\det(\lambda A)$ pour $A\in\mathcal{M}_n(\mathbb{K})$ ? {#homogeneite}
$\lambda^n\det A$ : chacune des $n$ colonnes est multipliée par $\lambda$.

## Le déterminant est-il additif ? {#non-additif}
Non : $\det(I_2+I_2)=4\neq 2$. Il est linéaire par rapport à **chaque colonne** séparément.

## Déterminant et inversibilité {#inversible}
$A$ est inversible si et seulement si $\det A\neq 0$, et alors $\det(A^{-1})=\frac{1}{\det A}$.

## Effet des opérations élémentaires {#operations}
Échanger deux colonnes (ou lignes) : signe changé. Multiplier une colonne par $\lambda$ : déterminant multiplié par $\lambda$. Ajouter à une colonne une combinaison des **autres** : inchangé.

## Matrice antisymétrique réelle de taille impaire {#antisymetrique}
Son déterminant est nul : $\det A=\det A^{\top}=\det(-A)=(-1)^n\det A=-\det A$.
