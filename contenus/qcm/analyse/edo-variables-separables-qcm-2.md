---
id: edo-variables-separables-qcm-2
notions: [edo-variables-separables]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [separation-sans-solutions-constantes]
origine: lemme
relecture: a-relire
---

## Question
On considère $y' = 2\sqrt{\lvert y\rvert}$ sur $\mathbb{R}$, avec la condition $y(0) = 0$. Quelles affirmations sont justes ?

## Choix
- [x] La fonction nulle est solution.
  > Juste : $0 = 2\sqrt{0}$.
- [x] La fonction égale à $0$ sur $]-\infty,0]$ et à $x^2$ sur $[0,+\infty[$ est solution.
  > Juste : pour $x > 0$, $y'(x) = 2x = 2\sqrt{x^2}$ ; pour $x < 0$, $0 = 0$ ; en $0$, les dérivées à gauche et à droite sont nulles et $y'(0) = 0 = 2\sqrt{0}$.
- [ ] Le problème a une unique solution, car l'équation est à variables séparables.
  > Faux : les deux réponses précédentes sont deux solutions distinctes. L'unicité demande une hypothèse sur $g$ (classe $C^1$, par exemple), que $y \mapsto 2\sqrt{\lvert y\rvert}$ ne vérifie pas en $0$.
- [ ] En divisant par $2\sqrt{\lvert y\rvert}$, on obtient toutes les solutions.
  > Faux : la division suppose $y(x) \neq 0$ ; elle perd la solution nulle et toutes les solutions qui s'annulent sur un intervalle.
