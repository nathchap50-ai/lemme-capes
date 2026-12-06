---
id: determinant-ce-1
type: contre-exemple
titre: "Le déterminant n'est pas additif"
notions: [determinant]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [det-additif]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve :
1. deux matrices $A,B\in\mathcal{M}_2(\mathbb{R})$ inversibles telles que $\det(A+B)\neq\det A+\det B$ ;
2. deux matrices $A,B\in\mathcal{M}_2(\mathbb{R})$ non inversibles dont la somme est inversible.

## Indices
1. Essaie $A=B=I_2$.
2. Pour la question 2, deux matrices diagonales ayant chacune un zéro sur la diagonale, à des places différentes.

## Étape clé
Le déterminant est linéaire colonne par colonne, ce qui ne donne pas la linéarité globale.

## Corrigé
**1.** $A=B=I_2$ : $\det(A+B)=\det(2I_2)=4$ et $\det A+\det B=2$.

**2.** $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ sont de déterminant nul, et $A+B=I_2$ est de déterminant $1\neq 0+0$.

## Erreurs fréquentes
- Confondre la linéarité par rapport à une colonne (les autres étant fixées) et la linéarité de $A\mapsto\det A$.
