---
id: series-entieres-regularite-qcm-3
notions: [series-entieres-regularite]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [rayon-ensemble-de-convergence]
origine: lemme
relecture: a-relire
---

## Question
Soit $S(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{x^n}{n^2}$. Quelles affirmations sont vraies ?

## Choix
- [x] La série a pour rayon $1$ et converge normalement sur $[-1, 1]$.
  > Juste : le quotient $\frac{n^2}{(n+1)^2}$ tend vers $1$, et pour $|x| \leq 1$, $\left|\frac{x^n}{n^2}\right| \leq \frac{1}{n^2}$, terme d'une série convergente.
- [x] $S$ est continue sur $[-1, 1]$.
  > Juste : convergence normale sur $[-1,1]$ de fonctions continues.
- [ ] $S$ est dérivable sur $[-1, 1]$ et $S'(x) = \sum_{n \geq 1} \frac{x^{n-1}}{n}$.
  > Faux : la dérivation terme à terme ne vaut que sur $]-1,1[$. En $x = 1$, la série dérivée est la série harmonique, divergente, et $S'(x) \to +\infty$ quand $x \to 1^-$ : $S$ n'est pas dérivable en $1$.
- [x] $S$ est de classe $C^\infty$ sur $]-1, 1[$.
  > Juste : c'est le théorème de dérivation des séries entières sur l'intervalle ouvert de convergence.
