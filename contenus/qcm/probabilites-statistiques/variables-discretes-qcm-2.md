---
id: variables-discretes-qcm-2
notions: [variables-discretes, loi-geometrique]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On cherche une constante $c$ telle que $P(X=k)=\dfrac{c}{2^k}$ pour tout $k\in\mathbb{N}^*$ définisse une loi. Quelles affirmations sont vraies ?

## Choix
- [x] $c=1$.
  > Juste : $\sum_{k\geq 1}\frac{1}{2^k}=\frac{1/2}{1-1/2}=1$, donc il faut $c=1$.
- [ ] $c=\frac12$.
  > Faux : la somme vaudrait $\frac12$. On a confondu $\sum_{k\geq 0}$ (qui vaut $2$) et $\sum_{k\geq 1}$.
- [x] $X$ admet une espérance et $E(X)=2$.
  > Juste : $X$ suit la loi géométrique de paramètre $\frac12$, d'espérance $\frac{1}{1/2}=2$ ; la série $\sum\frac{k}{2^k}$ converge absolument.
- [ ] $X$ n'a pas d'espérance, car elle prend une infinité de valeurs.
  > Faux : une variable discrète infinie peut avoir une espérance ; il suffit que $\sum kP(X=k)$ converge absolument.
