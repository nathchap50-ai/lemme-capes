---
id: developpements-serie-entiere-qcm-2
notions: [developpements-serie-entiere]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [dl-confondu-avec-dse]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction de classe $C^\infty$ sur $\mathbb{R}$. Quelles affirmations sont vraies en général ?

## Choix
- [x] $f$ admet en $0$ un développement limité à tout ordre.
  > Juste : par la formule de Taylor-Young, $f(x) = \sum_{k=0}^n \frac{f^{(k)}(0)}{k!}x^k + o(x^n)$ pour tout $n$.
- [ ] $f$ est développable en série entière sur un intervalle $]-r, r[$, avec $r > 0$.
  > Faux : $e^{-1/x^2}$ (prolongée par $0$) est $C^\infty$, sa série de Taylor en $0$ est nulle, et elle ne coïncide avec la fonction en aucun point non nul.
- [ ] La série de Taylor de $f$ en $0$ a un rayon de convergence strictement positif.
  > Faux en général : il existe des fonctions $C^\infty$ dont la série de Taylor a un rayon nul (théorème de Borel : toute suite de réels est la suite des $f^{(n)}(0)$ d'une fonction $C^\infty$ ; avec $f^{(n)}(0) = (n!)^2$, les coefficients valent $n!$).
- [ ] Si la série de Taylor de $f$ en $0$ a un rayon $R > 0$, sa somme est égale à $f$ sur $]-R, R[$.
  > Faux : pour $e^{-1/x^2}$, la série de Taylor est nulle, de rayon $+\infty$, et sa somme diffère de $f$ partout sauf en $0$.
