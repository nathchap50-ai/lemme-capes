---
id: rang-matrice-qcm-3
notions: [rang-matrice]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $a\in\mathbb{R}$ et $M_a=\begin{pmatrix}1&1&1\\1&a&1\\1&1&a\end{pmatrix}$. Quel est le rang de $M_a$ ?

## Choix
- [x] $3$ si $a\neq 1$, et $1$ si $a=1$.
  > Juste : $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ donnent les lignes $(0,a-1,0)$ et $(0,0,a-1)$ ; la matrice obtenue est triangulaire.
- [ ] $3$ pour tout $a$.
  > Faux : pour $a=1$, les trois lignes sont égales.
- [ ] $2$ si $a=1$.
  > Faux : pour $a=1$, toutes les lignes valent $(1,1,1)$, le rang est $1$.
- [ ] $3$ si $a\notin\{1,-2\}$.
  > Faux : on confond avec la matrice qui a $a$ sur toute la diagonale ; ici le coefficient $(1,1)$ vaut $1$, et l'échelonnement montre que seul $a=1$ fait chuter le rang.
