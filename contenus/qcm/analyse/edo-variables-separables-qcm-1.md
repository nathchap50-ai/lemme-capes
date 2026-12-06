---
id: edo-variables-separables-qcm-1
notions: [edo-variables-separables]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [solution-edo-sur-reunion-intervalles, edo-non-lineaire-definie-sur-r]
origine: lemme
relecture: a-relire
---

## Question
On considère le problème $y' = y^2$, $y(0) = 1$. Quelles affirmations sont justes ?

## Choix
- [x] La fonction $x \mapsto \frac{1}{1-x}$, définie sur $]-\infty,1[$, est solution.
  > Juste : sa dérivée est $\frac{1}{(1-x)^2} = y^2$ et elle vaut $1$ en $0$.
- [ ] La fonction $x \mapsto \frac{1}{1-x}$, définie sur $\mathbb{R}\setminus\{1\}$, est la solution du problème.
  > Faux : une solution est définie sur un intervalle. Le morceau sur $]1,+\infty[$ n'a aucun lien avec la condition en $0$ ; sur $]1,+\infty[$, on pourrait le remplacer par $x \mapsto -\frac1x$ ou par la fonction nulle, qui sont aussi solutions de l'équation.
- [ ] Comme $y \mapsto y^2$ est définie sur $\mathbb{R}$, il existe une solution définie sur $\mathbb{R}$.
  > Faux : ce raisonnement vaut pour les équations linéaires. Ici la solution tend vers $+\infty$ en $1^-$ et ne se prolonge pas.
- [ ] La fonction nulle est solution du problème.
  > Faux : elle est solution de l'équation, mais ne vérifie pas $y(0) = 1$.
