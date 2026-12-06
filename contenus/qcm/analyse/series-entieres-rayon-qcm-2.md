---
id: series-entieres-rayon-qcm-2
notions: [series-entieres-rayon]
geste: appliquer
difficulte: 2
duree: 3
confusions: [dalembert-coefficients-nuls]
origine: lemme
relecture: a-relire
---

## Question
Quel est le rayon de convergence de la série entière $\displaystyle\sum_{n \geq 0} \frac{x^{2n}}{4^n}$ ?

## Choix
- [ ] $4$
  > Faux : on a appliqué d'Alembert à la suite $\left(\frac{1}{4^n}\right)$, comme si c'était le coefficient de $x^n$. Mais le coefficient de $x^{2n}$ est $\frac{1}{4^n}$ et celui de $x^{2n+1}$ est nul.
- [x] $2$
  > Juste : pour $x \neq 0$, avec $u_n = \frac{|x|^{2n}}{4^n}$, $\frac{u_{n+1}}{u_n} = \frac{x^2}{4}$. Convergence si $x^2 < 4$, divergence grossière si $x^2 > 4$. On peut aussi voir la série géométrique de raison $\frac{x^2}{4}$.
- [ ] $\frac14$
  > Faux : c'est la limite du quotient mal posé $\frac{a_{n+1}}{a_n}$ pour $a_n = \frac{1}{4^n}$, et en plus sans passer à l'inverse.
- [ ] $\sqrt{2}$
  > Faux : la condition de convergence est $\frac{x^2}{4} < 1$, soit $|x| < 2$.
