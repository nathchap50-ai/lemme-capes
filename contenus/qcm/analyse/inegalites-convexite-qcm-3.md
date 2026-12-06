---
id: inegalites-convexite-qcm-3
notions: [inegalites-convexite]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [convexite-hors-intervalle]
origine: lemme
relecture: a-relire
---

## Question
Sur quel ensemble l'inégalité $\sin x \leq x$ est-elle vraie ?

## Choix
- [ ] Sur $\mathbb{R}$, car la tangente à $\sin$ en $0$ est $y = x$.
  > Faux : $\sin$ n'est pas concave sur $\mathbb{R}$. En $x = -\frac{\pi}{2}$, $\sin x = -1 > -\frac{\pi}{2}$.
- [ ] Sur $[0, \pi]$ seulement.
  > Faux : elle reste vraie au-delà, car pour $x > \pi$, $\sin x \leq 1 < x$.
- [x] Sur $[0, +\infty[$.
  > Juste : par concavité de $\sin$ sur $[0, \pi]$ (sous sa tangente en $0$), puis $\sin x \leq 1 < x$ pour $x > \pi$. Pour $x < 0$, c'est l'inégalité inverse qui vaut.
- [ ] Sur $\left[0, \frac{\pi}{2}\right]$ seulement.
  > Faux : c'est l'intervalle de l'inégalité de Jordan $\frac{2}{\pi}x \leq \sin x$, pas celui de $\sin x \leq x$.
