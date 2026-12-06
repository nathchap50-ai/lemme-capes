---
id: operations-derivees-qcm-2
notions: [operations-derivees]
geste: appliquer
difficulte: 1
duree: 2
confusions: [derivee-composee-sans-facteur]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x) = \cos(x^2)$ sur $\mathbb{R}$. Que vaut $f'(x)$ ?

## Choix
- [ ] $-\sin(x^2)$
  > Faux : on a oublié de multiplier par la dérivée de la fonction intérieure $x \mapsto x^2$.
- [x] $-2x \sin(x^2)$
  > Juste : $(u \circ v)' = v' \times (u' \circ v)$ avec $u = \cos$, $v(x) = x^2$ : $f'(x) = 2x \times \big(-\sin(x^2)\big)$.
- [ ] $-\sin(2x)$
  > Faux : on a composé $u'$ avec $v'$ au lieu de multiplier $v'$ par $u' \circ v$.
- [ ] $-2x \sin x$
  > Faux : c'est $u'$ évaluée en $x$ et non en $v(x) = x^2$.
