---
id: bornes-atteintes-qcm-2
notions: [bornes-atteintes]
geste: appliquer
difficulte: 2
duree: 2
confusions: [image-segment-extremites]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : x \mapsto x^2 - 2x$ sur $[-1, 2]$. Quel est l'ensemble $f([-1,2])$ ?

## Choix
- [ ] $[0, 3]$
  > Faux : $f(2) = 0$ et $f(-1) = 3$, mais ce n'est pas $[f(2), f(-1)]$, car $f$ n'est pas monotone sur $[-1,2]$ : elle prend la valeur $-1$ en $1$.
- [x] $[-1, 3]$
  > Juste : $f(x) = (x-1)^2 - 1$ est décroissante sur $[-1,1]$, croissante sur $[1,2]$ ; son minimum vaut $f(1) = -1$, son maximum $\max(f(-1), f(2)) = \max(3,0) = 3$. Par continuité, l'image est le segment $[-1,3]$.
- [ ] $[-1, 0]$
  > Faux : c'est l'image de $[1,2]$ seulement. Sur $[-1,1]$, $f$ décroît de $3$ à $-1$.
- [ ] $\{-1\} \cup [0,3]$
  > Faux : l'image d'un intervalle par une fonction continue est un intervalle, donc pas de « trou ».
