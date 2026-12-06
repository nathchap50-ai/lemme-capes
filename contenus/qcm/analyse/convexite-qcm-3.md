---
id: convexite-qcm-3
notions: [convexite]
geste: appliquer
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x) = x^4 - 6x^2$ sur $\mathbb{R}$. Où sont les points d'inflexion de sa courbe ?

## Choix
- [ ] En $0$ seulement.
  > Faux : $f''(x) = 12x^2 - 12$ ; $f''(0) = -12 \neq 0$. En $0$, $f$ a un maximum local, pas une inflexion.
- [x] Aux points d'abscisses $-1$ et $1$.
  > Juste : $f''(x) = 12(x-1)(x+1)$ s'annule en changeant de signe en $-1$ et en $1$ : $f$ est convexe sur $]-\infty,-1]$, concave sur $[-1,1]$, convexe sur $[1,+\infty[$.
- [ ] Aux points d'abscisses $-\sqrt 3$, $0$ et $\sqrt 3$.
  > Faux : ce sont les zéros de $f'(x) = 4x^3 - 12x$, c'est-à-dire des points critiques, pas des inflexions.
- [ ] Il n'y en a pas, car $f''$ est un polynôme pair.
  > Faux : la parité de $f''$ n'empêche pas les changements de signe.
