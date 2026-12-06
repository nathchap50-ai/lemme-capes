---
id: cauchy-schwarz-qcm-2
notions: [cauchy-schwarz]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles inégalités se déduisent directement de l'inégalité de Cauchy-Schwarz ?

## Choix
- [x] $(a_1+\dots+a_n)^2\leq n(a_1^2+\dots+a_n^2)$ pour tous réels $a_i$.
  > Juste : avec $b_i=1$ dans $\mathbb{R}^n$ usuel.
- [x] $\int_0^1f\times\int_0^1\frac1f\geq 1$ pour $f$ continue strictement positive sur $[0,1]$.
  > Juste : on applique l'inégalité à $\sqrt f$ et $\frac{1}{\sqrt f}$, dont le produit vaut $1$.
- [x] $|x_1y_1+x_2y_2+x_3y_3|\leq\sqrt{x_1^2+x_2^2+x_3^2}\sqrt{y_1^2+y_2^2+y_3^2}$.
  > Juste : c'est l'inégalité dans $\mathbb{R}^3$ usuel.
- [ ] $\int_0^1fg\leq\int_0^1f\times\int_0^1g$ pour $f,g$ continues positives.
  > Faux : ce n'est pas Cauchy-Schwarz, et c'est faux en général ; avec $f=g$ nulle sur $\left[0,\frac12\right]$ et affine de $0$ à $1$ sur $\left[\frac12,1\right]$, on trouve $\frac16>\frac1{16}$.
