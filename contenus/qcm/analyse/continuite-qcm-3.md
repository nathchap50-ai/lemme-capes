---
id: continuite-qcm-3
notions: [continuite]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions se prolongent par continuité en $0$ ?

## Choix
- [x] $x \mapsto x\sin\frac{1}{x}$ sur $\mathbb{R}^*$
  > Juste : $|x\sin\frac{1}{x}| \leq |x| \to 0$ ; on pose $f(0) = 0$.
- [ ] $x \mapsto \sin\frac{1}{x}$ sur $\mathbb{R}^*$
  > Faux : elle n'a pas de limite en $0$ (elle vaut $0$ en $\frac{1}{2n\pi}$ et $1$ en $\frac{1}{2n\pi + \pi/2}$).
- [ ] $x \mapsto \frac{1}{x^2}$ sur $\mathbb{R}^*$
  > Faux : sa limite en $0$ est $+\infty$ ; un prolongement par continuité exige une limite finie.
- [x] $x \mapsto \frac{\ln(1 + x)}{x}$ sur $]-1, 0[\, \cup\, ]0, +\infty[$
  > Juste : c'est le taux d'accroissement de $x \mapsto \ln(1 + x)$ en $0$, qui tend vers sa dérivée en $0$, égale à $1$.
