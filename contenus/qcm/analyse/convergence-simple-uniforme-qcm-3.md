---
id: convergence-simple-uniforme-qcm-3
notions: [convergence-simple-uniforme]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $n \geq 1$ et $x \geq 0$, on pose $f_n(x) = nx\,e^{-nx}$. La suite $(f_n)$ converge simplement vers la fonction nulle sur $[0, +\infty[$. Que vaut $\sup_{x \geq 0} |f_n(x)|$ ?

## Choix
- [ ] $0$
  > Faux : c'est la limite de $f_n(x)$ à $x$ fixé, pas le sup à $n$ fixé. Par exemple $f_n\!\left(\frac1n\right) = e^{-1} > 0$.
- [ ] $\frac1n$
  > Faux : la dérivée $f_n'(x) = n e^{-nx}(1 - nx)$ s'annule en $\frac1n$, mais le sup est la **valeur** $f_n\!\left(\frac1n\right)$, pas l'abscisse.
- [x] $e^{-1}$
  > Juste : $f_n$ croît sur $\left[0, \frac1n\right]$, décroît ensuite, et $f_n\!\left(\frac1n\right) = e^{-1}$. Le sup ne tend pas vers $0$ : la convergence n'est pas uniforme sur $[0, +\infty[$.
- [ ] $\frac{n}{e}$
  > Faux : en $x = \frac1n$, le facteur $n$ est compensé par $x$ : $nx = 1$.
