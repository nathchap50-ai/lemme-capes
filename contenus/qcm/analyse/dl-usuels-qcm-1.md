---
id: dl-usuels-qcm-1
notions: [dl-usuels]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est le développement limité d'ordre $3$ en $0$ de $\ln(1+x)$ ?

## Choix
- [x] $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} + o(x^3)$.
  > Juste : on intègre $\frac{1}{1+x} = 1 - x + x^2 + o(x^2)$ et $\ln 1 = 0$.
- [ ] $x - \dfrac{x^2}{2} + \dfrac{x^3}{6} + o(x^3)$.
  > Faux : les coefficients sont en $\frac1k$, pas en $\frac1{k!}$. La dérivée troisième de $\ln(1+x)$ en $0$ vaut $2$, et $\frac{2}{3!} = \frac13$.
- [ ] $x + \dfrac{x^2}{2} + \dfrac{x^3}{3} + o(x^3)$.
  > Faux : les signes alternent. C'est le DL de $-\ln(1-x)$.
- [ ] $1 + x - \dfrac{x^2}{2} + o(x^3)$.
  > Faux : $\ln(1+0) = 0$, il n'y a pas de terme constant ; et ce DL est incomplet à l'ordre $3$.
