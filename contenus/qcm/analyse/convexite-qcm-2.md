---
id: convexite-qcm-2
notions: [convexite]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ dérivable et convexe sur un intervalle $I$, et $a \in I$. Quelles affirmations sont justes ?

## Choix
- [x] Pour tout $x \in I$, $f(x) \geq f(a) + f'(a)(x - a)$.
  > Juste : la courbe d'une fonction convexe dérivable est au-dessus de ses tangentes.
- [ ] Pour tout $x \in I$, $f(x) \leq f(a) + f'(a)(x - a)$.
  > Faux : c'est la propriété des fonctions concaves. Pour $f = \exp$ et $a = 0$, elle donnerait $e^x \leq 1 + x$, faux en $x = 1$.
- [x] $f'$ est croissante sur $I$.
  > Juste : c'est une caractérisation des fonctions convexes dérivables.
- [ ] $f$ est deux fois dérivable sur $I$ et $f'' \geq 0$.
  > Faux : $f$ n'est pas supposée deux fois dérivable. Par exemple $f(x) = x|x| + x^2$, de dérivée $2|x| + 2x$ croissante, est convexe et dérivable, mais pas deux fois dérivable en $0$.
