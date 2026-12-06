---
id: applications-dl-qcm-2
notions: [applications-dl]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [dl-donc-derivable]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ définie sur un intervalle ouvert contenant $1$, avec $f(1) = 2$ et, quand $x \to 1$, $f(x) = 2 + 3(x-1)^3 + o\bigl((x-1)^3\bigr)$. Quelles affirmations sont vraies ?

## Choix
- [x] $f$ est dérivable en $1$ et $f'(1) = 0$.
  > Juste : par troncature, $f(x) = 2 + 0\cdot(x-1) + o(x-1)$, ce qui est la dérivabilité en $1$ avec $f'(1) = 0$.
- [ ] $f$ admet un minimum local en $1$.
  > Faux : $f(x) - f(1)$ a le signe de $3(x-1)^3$ près de $1$, négatif à gauche, positif à droite. Pas d'extremum.
- [x] La courbe traverse sa tangente au point d'abscisse $1$.
  > Juste : la tangente est $y = 2$ et la différence change de signe en $1$, car le premier terme non nul est de degré impair.
- [ ] $f$ est deux fois dérivable en $1$ et $f''(1) = 0$.
  > Faux : un DL d'ordre $3$ ne garantit pas l'existence de $f''(1)$. Avec $h(y) = y^4\sin\frac{1}{y^2}$, $h(0) = 0$, la fonction $f(x) = 2 + 3(x-1)^3 + h(x-1)$ a ce DL ($|h(y)| \leq y^4$), mais $\frac{h'(y)}{y} = 4y^2\sin\frac{1}{y^2} - 2\cos\frac{1}{y^2}$ n'a pas de limite en $0$ : $f'$ n'est pas dérivable en $1$.
