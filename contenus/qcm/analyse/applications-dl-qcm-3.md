---
id: applications-dl-qcm-3
notions: [applications-dl]
geste: appliquer
difficulte: 2
duree: 3
confusions: [o-un-egal-zero]
origine: lemme
relecture: a-relire
---

## Question
Quelle est l'asymptote en $+\infty$ à la courbe de $f : x \mapsto \sqrt{x^2 + x + 1}$, et quelle est la position de la courbe ?

## Choix
- [ ] La droite $y = x$, puisque $f(x) \sim x$.
  > Faux : un équivalent ne donne pas d'asymptote. Ici $f(x) - x \to \frac12$, qui n'est pas nul.
- [x] La droite $y = x + \frac12$, la courbe étant au-dessus.
  > Juste : $f(x) = x + \frac12 + \frac{3}{8x} + o\left(\frac1x\right)$, et $\frac{3}{8x} > 0$.
- [ ] La droite $y = x + \frac12$, la courbe étant au-dessous.
  > Faux : le terme suivant est $\frac{3}{8x}$, positif pour $x > 0$. Le coefficient vient de $\frac12 - \frac18 = \frac38$.
- [ ] La droite $y = x + 1$.
  > Faux : $\sqrt{1 + u} = 1 + \frac u2 + o(u)$, d'où un terme constant $\frac12$ et non $1$.
