---
id: convexite-qcm-1
notions: [convexite]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [operations-convexes]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ et $g$ deux fonctions convexes sur $\mathbb{R}$. Lesquelles des fonctions suivantes sont nécessairement convexes sur $\mathbb{R}$ ?

## Choix
- [x] $f + g$
  > Juste : on ajoute les deux inégalités de convexité.
- [ ] $fg$
  > Faux : $f(x) = x$ et $g(x) = x^2$ sont convexes, mais $x^3$ a une dérivée seconde $6x < 0$ sur $]-\infty, 0[$.
- [ ] $g \circ f$
  > Faux : $f(x) = x^2$ et $g(x) = -x$ (affine, donc convexe) donnent $-x^2$, concave. Il faut $g$ croissante.
- [x] $\max(f, g)$
  > Juste : $f(tx + (1-t)y) \leq t f(x) + (1-t) f(y) \leq t\max(f,g)(x) + (1-t)\max(f,g)(y)$, et de même pour $g$.
