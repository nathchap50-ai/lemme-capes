---
id: derivees-successives-qcm-1
notions: [derivees-successives]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $n \geq 2$, que vaut la dérivée $n$-ième de $x \mapsto x^2 e^{x}$ ?

## Choix
- [ ] $x^2 e^x + 2nx\,e^x + 2e^x$
  > Faux : le coefficient du terme où $x^2$ est dérivé deux fois est $\binom{n}{2} \times 2 = n(n-1)$, pas $2$.
- [x] $\left(x^2 + 2nx + n(n-1)\right)e^x$
  > Juste : Leibniz avec $f = x^2$ ($f' = 2x$, $f'' = 2$, $f^{(k)} = 0$ pour $k \geq 3$) et $g = \exp$ : $x^2 e^x + n \cdot 2x\,e^x + \frac{n(n-1)}{2} \cdot 2\,e^x$.
- [ ] $\left(x^2 + 2x + 2\right)e^x$
  > Faux : c'est la somme des termes sans les coefficients binomiaux. Pour $n = 1$, la vraie dérivée est $(x^2 + 2x)e^x$.
- [ ] $2e^x$
  > Faux : on a dérivé seulement $x^2$ deux fois. La dérivée d'un produit fait intervenir les deux facteurs.
