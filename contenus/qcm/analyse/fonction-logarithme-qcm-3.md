---
id: fonction-logarithme-qcm-3
notions: [fonction-logarithme]
geste: rappeler
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On définit $L(x) = \int_1^x \frac{\mathrm{d}t}{t}$ pour $x > 0$. Quelles affirmations sont justes ?

## Choix
- [x] $L$ est dérivable sur $]0, +\infty[$ et $L'(x) = \frac1x$.
  > Juste : $t \mapsto \frac1t$ est continue sur l'intervalle $]0, +\infty[$, et le théorème fondamental de l'analyse s'applique.
- [x] $L(ab) = L(a) + L(b)$ pour tous $a, b > 0$.
  > Juste : $x \mapsto L(ax) - L(x)$ a une dérivée nulle sur $]0, +\infty[$ et vaut $L(a)$ en $1$.
- [x] La réciproque de $L$ est la fonction $\exp$.
  > Juste : $L$ est une bijection de $]0, +\infty[$ sur $\mathbb{R}$ ; sa réciproque $E$ vérifie $E' = E$ et $E(0) = 1$, ce qui caractérise $\exp$.
- [ ] $L$ est convexe sur $]0, +\infty[$.
  > Faux : $L''(x) = -\frac{1}{x^2} < 0$, donc $L$ est concave.
