---
id: sommes-de-riemann-qcm-2
notions: [sommes-de-riemann]
geste: rappeler
difficulte: 1
duree: 2
confusions: [serie-riemann-somme-riemann]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ continue sur $[0,1]$. Parmi ces suites, lesquelles convergent vers $\int_0^1f(x)\,\mathrm{d}x$ pour toute telle $f$ ?

## Choix
- [x] $\displaystyle\frac1n\sum_{k=0}^{n-1}f\!\left(\frac kn\right)$
  > Juste : c'est la somme des rectangles à gauche.
- [x] $\displaystyle\frac1n\sum_{k=1}^{n}f\!\left(\frac kn\right)$
  > Juste : rectangles à droite ; elle diffère de la précédente de $\frac{f(1)-f(0)}{n}$, qui tend vers $0$.
- [ ] $\displaystyle\sum_{k=1}^{n}f\!\left(\frac kn\right)$
  > Faux : il manque le facteur $\frac1n$, largeur des rectangles. Pour $f=1$, cette suite vaut $n$.
- [ ] $\displaystyle\sum_{k=1}^{n}\frac{1}{k^2}$
  > Faux : ce sont les sommes partielles d'une série de Riemann, sans rapport avec $f$. Les deux notions portent le même nom mais n'ont rien à voir.
