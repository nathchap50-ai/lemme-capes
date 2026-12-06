---
id: isometries-vectorielles-qcm-2
notions: [isometries-vectorielles]
geste: verifier-hypotheses
difficulte: 1
duree: 3
confusions: [determinant-un-donc-orthogonale, colonnes-orthogonales-donc-orthogonale]
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces matrices sont orthogonales ?

## Choix
- [ ] $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
  > Faux : son déterminant vaut $1$, mais sa deuxième colonne a pour norme $\sqrt2$.
- [ ] $\begin{pmatrix}1&1\\-1&1\end{pmatrix}$
  > Faux : ses colonnes sont orthogonales mais de norme $\sqrt2$ ; c'est $\sqrt2$ fois une matrice de rotation.
- [x] $\frac{1}{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$
  > Juste : colonnes orthogonales et unitaires ; c'est la rotation d'angle $-\frac\pi4$.
- [x] $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
  > Juste : ses colonnes sont $e_2$ et $e_1$ ; c'est la réflexion d'axe la droite $y=x$.
