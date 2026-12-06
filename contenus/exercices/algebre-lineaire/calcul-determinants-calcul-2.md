---
id: calcul-determinants-calcul-2
type: calcul
titre: "Un déterminant triangulaire par blocs"
notions: [calcul-determinants]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [sarrus-generalise]
reponse: '-2'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $\det\begin{pmatrix}1&2&0&0\\3&4&0&0\\5&6&1&1\\7&8&2&3\end{pmatrix}$.

## Indices
1. Repère un bloc de zéros.
2. Le déterminant d'une matrice est celui de sa transposée.

## Étape clé
La matrice est triangulaire inférieure par blocs : $\begin{pmatrix}A&0\\C&D\end{pmatrix}$ avec $A$, $D$ carrés de taille $2$.

## Corrigé
En transposant, on obtient une matrice triangulaire supérieure par blocs $\begin{pmatrix}A^{\top}&C^{\top}\\0&D^{\top}\end{pmatrix}$, de même déterminant. Donc
$$
\det M=\det A\cdot\det D=\det\begin{pmatrix}1&2\\3&4\end{pmatrix}\cdot\det\begin{pmatrix}1&1\\2&3\end{pmatrix}=(4-6)(3-2)=-2.
$$
Le bloc $C=\begin{pmatrix}5&6\\7&8\end{pmatrix}$ n'intervient pas.

## Erreurs fréquentes
- Appliquer une « règle de Sarrus » en taille $4$.
- Faire intervenir le bloc $C$ dans le résultat.
