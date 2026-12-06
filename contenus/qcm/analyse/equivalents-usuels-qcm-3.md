---
id: equivalents-usuels-qcm-3
notions: [equivalents-usuels]
geste: appliquer
difficulte: 2
duree: 3
confusions: [o-un-egal-zero]
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\displaystyle\lim_{n \to +\infty} \left(1 + \frac{2}{n}\right)^{n}$ ?

## Choix
- [ ] $1$, car $1 + \frac2n \to 1$ et $1$ à toute puissance vaut $1$.
  > Faux : c'est une forme indéterminée $1^\infty$. L'exposant $n$ n'est pas fixé, on ne peut pas passer à la limite dans la base seule.
- [x] $e^2$.
  > Juste : $\left(1 + \frac2n\right)^n = e^{n\ln(1 + 2/n)}$ et $n \ln\left(1 + \frac2n\right) \sim n \cdot \frac2n = 2$. L'exposant tend vers $2$, et $\exp$ est continue.
- [ ] $+\infty$, car $n \to +\infty$.
  > Faux : la base tend vers $1$, ce qui compense la croissance de l'exposant. Le calcul par le logarithme donne une limite finie.
- [ ] $e$.
  > Faux : c'est la limite de $\left(1 + \frac1n\right)^n$. Ici $\ln\left(1+\frac2n\right) \sim \frac2n$, d'où un facteur $2$ dans l'exposant.
