---
id: series-entieres-rayon-qcm-1
notions: [series-entieres-rayon]
geste: rappeler
difficulte: 1
duree: 2
confusions: [rayon-ensemble-de-convergence]
origine: lemme
relecture: a-relire
---

## Question
Quel est le rayon de convergence de la série entière $\displaystyle\sum_{n \geq 0} \frac{x^n}{n!}$ ?

## Choix
- [ ] $1$
  > Faux : c'est une erreur fréquente relevée par le jury bac+3 2026. Le quotient $\frac{1/(n+1)!}{1/n!} = \frac{1}{n+1}$ tend vers $0$, pas vers $1$.
- [ ] $\mathbb{R}$
  > Faux : la série converge bien pour tout réel $x$, mais le rayon est un nombre de $[0, +\infty]$, pas un ensemble.
- [x] $+\infty$
  > Juste : le quotient des coefficients tend vers $\ell = 0$, donc $R = \frac{1}{\ell} = +\infty$.
- [ ] $0$
  > Faux : c'est $\ell$, la limite du quotient, qui vaut $0$ ; le rayon est son inverse.
