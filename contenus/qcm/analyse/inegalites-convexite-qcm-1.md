---
id: inegalites-convexite-qcm-1
notions: [inegalites-convexite]
geste: rappeler
difficulte: 1
duree: 2
confusions: [positions-convexite-inversees]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ convexe et dérivable sur un intervalle $I$, et $a < b$ deux points de $I$. Quelles affirmations sont vraies ?

## Choix
- [x] Pour tout $x \in I$, $f(x) \geq f(a) + f'(a)(x - a)$.
  > Juste : une fonction convexe dérivable est au-dessus de chacune de ses tangentes, sur tout l'intervalle $I$.
- [ ] Pour tout $x \in [a,b]$, $f(x) \geq f(a) + \frac{f(b)-f(a)}{b-a}(x-a)$.
  > Faux : sur $[a,b]$, la courbe est sous la corde. Exemple : $f(x) = x^2$, $a = -1$, $b = 1$, corde $y = 1$ et $f(0) = 0 < 1$.
- [x] Pour tout $x \in I$ hors de $[a,b]$, $f(x) \geq f(a) + \frac{f(b)-f(a)}{b-a}(x-a)$.
  > Juste : hors du segment, la courbe est au-dessus de la droite qui prolonge la corde (conséquence de la croissance des pentes).
- [ ] Pour tout $x \in I$, $f(x) \leq f(a) + f'(a)(x-a)$.
  > Faux : c'est la propriété des fonctions concaves. Avec $f(x) = x^2$ et $a = 0$, on aurait $x^2 \leq 0$.
