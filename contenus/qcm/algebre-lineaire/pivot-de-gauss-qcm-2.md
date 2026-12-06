---
id: pivot-de-gauss-qcm-2
notions: [pivot-de-gauss]
geste: appliquer
difficulte: 1
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la forme échelonnée réduite de $\begin{pmatrix}1&2&3\\2&4&7\end{pmatrix}$ ?

## Choix
- [x] $\begin{pmatrix}1&2&0\\0&0&1\end{pmatrix}$
  > Juste : $L_2\leftarrow L_2-2L_1$ donne $(0,0,1)$, puis $L_1\leftarrow L_1-3L_2$ donne $(1,2,0)$.
- [ ] $\begin{pmatrix}1&2&3\\0&0&1\end{pmatrix}$
  > Faux : la matrice est échelonnée, mais pas réduite : le pivot de la ligne $2$ n'est pas le seul coefficient non nul de sa colonne.
- [ ] $\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}$
  > Faux : les deux premières colonnes sont proportionnelles, il ne peut pas y avoir de pivot dans la deuxième.
- [ ] $\begin{pmatrix}1&2&3\\0&0&0\end{pmatrix}$
  > Faux : $7\neq 2\cdot 3$, la seconde ligne ne s'annule pas ; le rang vaut $2$.
