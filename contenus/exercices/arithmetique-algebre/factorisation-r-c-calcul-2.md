---
id: factorisation-r-c-calcul-2
type: calcul
titre: "Factoriser X⁴ + 4"
notions: [factorisation-r-c]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [sans-racine-donc-irreductible]
reponse: '(X^2 + 2X + 2)(X^2 - 2X + 2)'
origine: lemme
relecture: a-relire
---

## Énoncé
Décompose $X^4 + 4$ en facteurs irréductibles dans $\mathbb{R}[X]$.

## Indices
1. $X^4 + 4$ n'a pas de racine réelle : est-il pour autant irréductible ?
2. Complète le carré : $X^4 + 4 = (X^2 + 2)^2 - 4X^2$.
3. Une différence de deux carrés se factorise.

## Étape clé
Faire apparaître une différence de carrés en ajoutant et retranchant $4X^2$.

## Corrigé
$$
X^4 + 4 = (X^2 + 2)^2 - (2X)^2 = (X^2 - 2X + 2)(X^2 + 2X + 2).
$$
Les deux facteurs ont pour discriminant $4 - 8 = -4 < 0$ : ils sont irréductibles dans $\mathbb{R}[X]$. Leurs racines complexes sont $1 \pm i$ et $-1 \pm i$.
