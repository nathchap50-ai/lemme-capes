---
id: edo-lineaire-ordre-1-qcm-2
notions: [edo-lineaire-ordre-1]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [oubli-de-l-intervalle]
origine: lemme
relecture: a-relire
---

## Question
On considère l'équation $xy' - y = 0$. Quelles affirmations sont justes ?

## Choix
- [x] Sur $]0,+\infty[$, ses solutions sont les fonctions $x \mapsto \lambda x$, $\lambda \in \mathbb{R}$.
  > Juste : sur cet intervalle, l'équation s'écrit $y' - \frac{y}{x} = 0$ ; $A(x) = -\ln x$ et $e^{-A(x)} = x$.
- [x] Sur $\mathbb{R}$, ses solutions sont les fonctions $x \mapsto \lambda x$, $\lambda \in \mathbb{R}$.
  > Juste : une solution vaut $\lambda x$ sur $]0,+\infty[$ et $\mu x$ sur $]-\infty,0[$ ; par continuité $y(0) = 0$, et la dérivabilité en $0$ impose $\lambda = \mu$ (dérivées à droite et à gauche). Réciproquement, $x \mapsto \lambda x$ convient.
- [ ] Pour tout $y_0 \in \mathbb{R}$, il existe une unique solution sur $\mathbb{R}$ telle que $y(0) = y_0$.
  > Faux : toutes les solutions s'annulent en $0$. Le théorème de Cauchy ne s'applique pas, car le coefficient de $y'$ s'annule en $0$.
- [ ] Sur $\mathbb{R}^*$, ses solutions sont les fonctions $x \mapsto \lambda x$, $\lambda \in \mathbb{R}$.
  > Faux : $\mathbb{R}^*$ n'est pas un intervalle ; la fonction égale à $x$ sur $]0,+\infty[$ et à $2x$ sur $]-\infty,0[$ est aussi solution.
