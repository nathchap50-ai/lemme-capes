---
id: primitives-usuelles-qcm-2
notions: [primitives-usuelles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [primitive-sans-derivee-interieure]
origine: lemme
relecture: a-relire
---

## Question
Une primitive de $x\mapsto\dfrac{x}{1+x^2}$ sur $\mathbb{R}$ est :

## Choix
- [ ] $\ln(1+x^2)$
  > Faux : sa dérivée est $\frac{2x}{1+x^2}$, le double de la fonction. Il manque le facteur $\frac12$.
- [x] $\frac12\ln(1+x^2)$
  > Juste : c'est $\frac12\cdot\frac{u'}u$ avec $u=1+x^2>0$.
- [ ] $\arctan x$
  > Faux : c'est une primitive de $\frac1{1+x^2}$, sans le $x$ au numérateur.
- [ ] $\frac{x^2}2\arctan x$
  > Faux : on ne primitive pas un quotient en primitivant numérateur et dénominateur séparément ; la dérivée de cette fonction est $x\arctan x+\frac{x^2}{2(1+x^2)}$.
