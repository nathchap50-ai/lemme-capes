---
id: derivee-reciproque-qcm-2
notions: [derivee-reciproque]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [reciproque-toujours-derivable]
origine: lemme
relecture: a-relire
---

## Question
Dans chaque cas, $f$ est une bijection dérivable de $I$ sur $J$. Pour lesquels la réciproque $f^{-1}$ est-elle dérivable **en tout point** de $J$ ?

## Choix
- [ ] $f(x) = x^3$, $I = J = \mathbb{R}$.
  > Non : $f'(0) = 0$, donc $f^{-1} = \sqrt[3]{\cdot}$ n'est pas dérivable en $f(0) = 0$.
- [x] $f(x) = x^3 + x$, $I = J = \mathbb{R}$.
  > Oui : $f'(x) = 3x^2 + 1 \geq 1 > 0$ ne s'annule jamais.
- [ ] $f = \sin$, $I = \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $J = [-1,1]$.
  > Non : $\sin'\left(\pm\frac{\pi}{2}\right) = \cos\left(\pm\frac{\pi}{2}\right) = 0$, donc $\arcsin$ n'est pas dérivable en $\pm 1$.
- [x] $f = \exp$, $I = \mathbb{R}$, $J = \,]0,+\infty[$.
  > Oui : $\exp' = \exp > 0$ ; $\ln$ est dérivable sur $]0,+\infty[$, de dérivée $y \mapsto \frac1y$.
