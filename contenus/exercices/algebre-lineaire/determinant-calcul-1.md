---
id: determinant-calcul-1
type: calcul
titre: "Combiner les règles de calcul"
notions: [determinant]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: [det-homogeneite]
reponse: '72'
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A,B\in\mathcal{M}_3(\mathbb{R})$ avec $\det A=2$ et $\det B=-3$. Calcule $\det\big(2A^{-1}B^2A^{\top}\big)$.

## Indices
1. Sépare le facteur $2$ : attention à la taille.
2. Utilise la multiplicativité, $\det(A^{-1})=\frac{1}{\det A}$ et $\det(A^{\top})=\det A$.

## Étape clé
$\det(2M)=2^3\det M$ pour $M$ de taille $3$.

## Corrigé
$$
\det\big(2A^{-1}B^2A^{\top}\big)=2^3\cdot\frac{1}{\det A}\cdot(\det B)^2\cdot\det A=8\cdot\frac12\cdot 9\cdot 2=72.
$$
On remarque que les facteurs $\det(A^{-1})$ et $\det(A^{\top})$ se compensent : le résultat vaut $8(\det B)^2$.

## Erreurs fréquentes
- Écrire $\det(2M)=2\det M$, ce qui donne $18$.
- Écrire $\det(B^2)=-9$ : c'est $(\det B)^2=9$.
