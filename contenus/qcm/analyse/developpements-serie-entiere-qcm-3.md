---
id: developpements-serie-entiere-qcm-3
notions: [developpements-serie-entiere]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [rayon-ensemble-de-convergence]
origine: lemme
relecture: a-relire
---

## Question
On sait que, pour $|x| < 1$, $\dfrac{1}{1+x^2} = \displaystyle\sum_{n \geq 0} (-1)^n x^{2n}$. Quelles affirmations sont vraies ?

## Choix
- [x] Le rayon de convergence de la série $\sum (-1)^n x^{2n}$ est $1$.
  > Juste : en $x = 1$, le terme $(-1)^n$ ne tend pas vers $0$ ; pour $|x| < 1$, la série géométrique de raison $-x^2$ converge.
- [ ] Comme $x \mapsto \frac{1}{1+x^2}$ est définie et $C^\infty$ sur $\mathbb{R}$, l'égalité vaut pour tout réel $x$.
  > Faux : en $x = 2$, le terme $(-1)^n 4^n$ ne tend pas vers $0$, la série diverge. Le rayon ne se lit pas sur le domaine de définition réel de la fonction.
- [x] En intégrant terme à terme, $\arctan x = \sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n+1}$ pour $|x| < 1$.
  > Juste : intégration terme à terme d'une série entière sur un segment inclus dans l'intervalle ouvert de convergence.
- [ ] Le rayon est $1$ parce que la fonction n'est pas définie en $x = \pm 1$.
  > Faux : la fonction est définie en $\pm 1$. L'obstacle vient des pôles complexes $\pm i$, de module $1$ ; en réel, on le constate en étudiant la série.
