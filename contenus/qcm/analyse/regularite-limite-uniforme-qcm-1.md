---
id: regularite-limite-uniforme-qcm-1
notions: [regularite-limite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [limite-simple-continue]
origine: lemme
relecture: a-relire
---

## Question
Soit $(f_n)$ une suite de fonctions continues sur $[0,1]$ qui converge simplement vers une fonction $f$. Quelles affirmations sont toujours vraies ?

## Choix
- [ ] $f$ est continue sur $[0,1]$.
  > Faux : $f_n(x) = x^n$ a pour limite simple la fonction qui vaut $0$ sur $[0,1[$ et $1$ en $1$, discontinue en $1$.
- [x] Si $f$ n'est pas continue sur $[0,1]$, la convergence n'est pas uniforme sur $[0,1]$.
  > Juste : c'est la contraposée du théorème de continuité d'une limite uniforme de fonctions continues.
- [ ] Si $f$ est continue sur $[0,1]$, la convergence est uniforme sur $[0,1]$.
  > Faux : $f_n(x) = n^2 x(1-x)^n$ tend simplement vers $0$ sur $[0,1]$, et $f_n\!\left(\frac{1}{n+1}\right) = \frac{n^2}{n+1}\left(\frac{n}{n+1}\right)^n \to +\infty$.
- [ ] $f$ est bornée sur $[0,1]$.
  > Faux : pour $n \geq 1$, posons $f_n(0) = 0$ et $f_n(x) = \min\left(n^2 x, \frac1x\right)$ pour $x \in \,]0,1]$. Chaque $f_n$ est continue sur $[0,1]$ (en $0$, $0 \leq f_n(x) \leq n^2 x$). Pour $x > 0$ fixé, $f_n(x) = \frac1x$ dès que $n^2 x^2 \geq 1$. La limite simple vaut $0$ en $0$ et $\frac1x$ ailleurs : elle n'est pas bornée.
