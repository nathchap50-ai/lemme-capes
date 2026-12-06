---
id: variables-a-densite-qcm-1
notions: [variables-a-densite]
geste: appliquer
difficulte: 2
duree: 3
confusions: [densite-lue-comme-probabilite]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ définie par $f(t)=ct$ si $t\in[0,2]$ et $f(t)=0$ sinon. On suppose que $f$ est une densité de probabilité et que $X$ a pour densité $f$. Quelles affirmations sont vraies ?

## Choix
- [x] $c=\frac12$.
  > Juste : $\int_0^2ct\,\mathrm{d}t=2c=1$, et $f\geq 0$ pour $c>0$.
- [ ] $c=2$.
  > Faux : on a écrit $\int_0^2t\,\mathrm{d}t=\frac12$ au lieu de $2$.
- [ ] $P(X=1)=f(1)=\frac12$.
  > Faux : pour une variable à densité, $P(X=1)=0$ ; la valeur $f(1)$ n'est pas une probabilité.
- [x] $P(X\leq 1)=\frac14$.
  > Juste : $\int_0^1\frac t2\,\mathrm{d}t=\frac14$.
