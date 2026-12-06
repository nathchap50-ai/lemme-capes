---
id: produit-scalaire-espace-calcul-1
type: calcul
titre: "Distance d'un point à un plan"
notions: [produit-scalaire-espace]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: '\frac{7}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
En repère orthonormé de l'espace, calcule la distance du point $M(1,2,3)$ au plan $\mathcal{P}$ d'équation $2x-y+2z+1=0$.

## Indices
1. Un vecteur normal à $\mathcal{P}$ se lit sur son équation.
2. La formule fait intervenir $\sqrt{a^2+b^2+c^2}$.

## Étape clé
$d(M,\mathcal{P})=\frac{|2\times 1-2+2\times 3+1|}{\sqrt{4+1+4}}$.

## Corrigé
Le repère est orthonormé, donc
$$
d(M,\mathcal{P})=\frac{|2-2+6+1|}{\sqrt{2^2+(-1)^2+2^2}}=\frac{7}{3}.
$$
Le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ s'obtient avec $\overrightarrow{MH}=-\frac{7}{9}\vec n$, où $\vec n(2,-1,2)$ : $H\left(-\frac59,\frac{25}{9},\frac{13}{9}\right)$, et l'on vérifie $-\frac{10}{9}-\frac{25}{9}+\frac{26}{9}+1=0$.

## Erreurs fréquentes
- Oublier le terme constant $d=1$ dans le numérateur.
- Diviser par $a^2+b^2+c^2=9$ au lieu de $3$.
