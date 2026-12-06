---
id: puissances-croissances-comparees-qcm-2
notions: [puissances-croissances-comparees]
geste: appliquer
difficulte: 2
duree: 3
confusions: [un-puissance-infini]
origine: lemme
relecture: a-relire
---

## Question
Quelles limites sont correctes ?

## Choix
- [ ] $\lim_{x \to +\infty} \left(1 + \frac1x\right)^x = 1$
  > Faux : $1^{+\infty}$ est une forme indéterminée. $x\ln\left(1 + \frac1x\right) \to 1$, donc la limite vaut $e$.
- [x] $\lim_{x \to 0^+} x^x = 1$
  > Juste : $x^x = e^{x\ln x}$ et $x\ln x \to 0$.
- [x] $\lim_{x \to +\infty} \frac{(\ln x)^3}{\sqrt x} = 0$
  > Juste : croissance comparée avec $\beta = 3$ et $\alpha = \frac12 > 0$.
- [ ] $\lim_{x \to -\infty} x^2 e^x = +\infty$
  > Faux : avec $t = -x \to +\infty$, $x^2 e^x = \frac{t^2}{e^t} \to 0$.
