---
id: inegalite-bienayme-tchebychev-qcm-2
notions: [inegalite-bienayme-tchebychev]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [markov-sans-positivite]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations découlent de l'inégalité de Markov ?

## Choix
- [x] Si $X\geq 0$ et $E(X)=2$, alors $P(X\geq 10)\leq 0{,}2$.
  > Juste : $P(X\geq 10)\leq\frac{E(X)}{10}=0{,}2$, sous l'hypothèse de positivité.
- [ ] Si $E(X)=2$, sans hypothèse de signe, alors $P(X\geq 10)\leq 0{,}2$.
  > Faux : sans positivité, l'inégalité tombe. Si $X$ vaut $-80$ avec probabilité $\frac12$ et $84$ avec probabilité $\frac12$, $E(X)=2$ et $P(X\geq 10)=\frac12$.
- [ ] Si $X\geq 0$ et $E(X)=2$, alors $P(X\geq 10)=0{,}2$.
  > Faux : l'inégalité donne une majoration, pas une égalité. Pour $X=2$ constante, $P(X\geq 10)=0$.
- [x] Si $X\geq 0$ et $E(X)=2$, alors $P(X<10)\geq 0{,}8$.
  > Juste : c'est l'événement contraire, $P(X<10)=1-P(X\geq 10)\geq 0{,}8$.
