---
id: series-entieres-regularite-qcm-2
notions: [series-entieres-regularite]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\displaystyle\sum_{n=1}^{+\infty} \frac{n}{3^n}$ ?

## Choix
- [ ] $\frac{3}{2}$
  > Faux : c'est $\sum_{n \geq 0} \frac{1}{3^n} = \frac{1}{1 - 1/3}$, la série géométrique sans le facteur $n$.
- [x] $\frac{3}{4}$
  > Juste : $\sum_{n \geq 1} n x^n = \frac{x}{(1-x)^2}$ sur $]-1,1[$ (dérivation terme à terme de $\sum x^n$, puis multiplication par $x$). En $x = \frac13$ : $\frac{1/3}{4/9} = \frac34$.
- [ ] $\frac{9}{4}$
  > Faux : c'est $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1-x)^2}$ en $x = \frac13$ ; il manque le facteur $x = \frac13$.
- [ ] $\frac12$
  > Faux : c'est $\sum_{n \geq 1} \frac{1}{3^n} = \frac{1/3}{1 - 1/3}$ ; le facteur $n$ a été oublié.
