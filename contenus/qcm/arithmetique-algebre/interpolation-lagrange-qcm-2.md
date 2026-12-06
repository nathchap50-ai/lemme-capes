---
id: interpolation-lagrange-qcm-2
notions: [interpolation-lagrange]
geste: rappeler
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $n \geq 1$, $x_0, \dots, x_n$ des réels deux à deux distincts et $L_0, \dots, L_n$ les polynômes de Lagrange associés. Quelles égalités sont vraies ?

## Choix
- [x] $\sum_{i=0}^{n} L_i = 1$
  > Juste : la constante $1$ est dans $\mathbb{R}_n[X]$, et $1 = \sum 1 \times L_i$.
- [x] $\sum_{i=0}^{n} x_i L_i = X$
  > Juste : $X \in \mathbb{R}_n[X]$ car $n \geq 1$, et $X = \sum x_i L_i$.
- [ ] $\sum_{i=0}^{n} L_i = n + 1$
  > Faux : en $x_0$, la somme vaut $L_0(x_0) = 1$.
- [ ] $\prod_{i=0}^{n} L_i = 1$
  > Faux : ce produit est de degré $n(n + 1)$, non constant pour $n \geq 1$ ; il s'annule en chaque $x_j$.
