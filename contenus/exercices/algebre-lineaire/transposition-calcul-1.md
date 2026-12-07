---
id: transposition-calcul-1
type: calcul
titre: "Partie symétrique, partie antisymétrique"
notions: [transposition]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: 'S=\begin{pmatrix}1&3\\3&3\end{pmatrix},\ T=\begin{pmatrix}0&-1\\1&0\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Écris $A=\begin{pmatrix}1&2\\4&3\end{pmatrix}$ comme somme d'une matrice symétrique $S$ et d'une matrice antisymétrique $T$.

## Indices
1. $S=\frac{A+A^{\top}}{2}$ et $T=\frac{A-A^{\top}}{2}$.

## Étape clé
Calculer $A^{\top}=\begin{pmatrix}1&4\\2&3\end{pmatrix}$ sans se tromper de coefficient.

## Corrigé
$A^{\top}=\begin{pmatrix}1&4\\2&3\end{pmatrix}$, donc
$$
S=\frac{A+A^{\top}}{2}=\begin{pmatrix}1&3\\3&3\end{pmatrix},\qquad T=\frac{A-A^{\top}}{2}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$
Vérification : $S$ est symétrique, $T^{\top}=-T$, et $S+T=\begin{pmatrix}1&2\\4&3\end{pmatrix}=A$. La décomposition est unique : si $A=S+T$, alors $A^{\top}=S-T$, d'où $S=\frac{A+A^{\top}}{2}$ et $T=\frac{A-A^{\top}}{2}$.

## Erreurs fréquentes
- Oublier le facteur $\frac12$, ce qui donne $S+T=2A$.
