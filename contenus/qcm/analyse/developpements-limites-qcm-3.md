---
id: developpements-limites-qcm-3
notions: [developpements-limites]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est le développement limité d'ordre $3$ en $0$ de $x \mapsto \dfrac{\sin x}{1 - x}$ ?

## Choix
- [x] $x + x^2 + \dfrac56 x^3 + o(x^3)$.
  > Juste : $\left(x - \frac{x^3}{6}\right)(1 + x + x^2) = x + x^2 + x^3 - \frac{x^3}{6} + (\text{termes de degré} \geq 4)$.
- [ ] $x + x^2 + x^3 + o(x^3)$.
  > Faux : le terme $-\frac{x^3}{6}$ de $\sin x$, multiplié par le $1$ de $\frac{1}{1-x}$, contribue au degré $3$.
- [ ] $x - \dfrac{x^3}{6} + o(x^3)$.
  > Faux : c'est le DL de $\sin x$ seul ; on a oublié de multiplier par $1 + x + x^2$.
- [ ] $x + x^2 + \dfrac76 x^3 + o(x^3)$.
  > Faux : erreur de signe. Le DL de $\sin x$ est $x - \frac{x^3}{6} + o(x^3)$, d'où $1 - \frac16 = \frac56$ et non $1 + \frac16$.
