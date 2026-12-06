---
id: series-entieres-regularite-qcm-1
notions: [series-entieres-regularite]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Question
Soit $\sum a_n x^n$ une série entière de rayon $R \in \,]0, +\infty[$ et $S$ sa somme. Quelles affirmations sont toujours vraies ?

## Choix
- [ ] La série converge normalement sur $]-R, R[$.
  > Faux : pour $\sum x^n$ ($R = 1$), $\sup_{]-1,1[} |x^n| = 1$. La convergence normale a lieu sur les segments $[-r, r]$ avec $r < R$.
- [x] La série converge normalement sur $\left[-\frac{R}{2}, \frac{R}{2}\right]$.
  > Juste : $\frac{R}{2} < R$, donc $\sum |a_n| \left(\frac{R}{2}\right)^n$ converge, et c'est un majorant indépendant de $x$.
- [x] $S$ est de classe $C^\infty$ sur $]-R, R[$.
  > Juste : on dérive terme à terme autant de fois qu'on veut, chaque série dérivée ayant le rayon $R$.
- [ ] $S$ est bornée sur $]-R, R[$.
  > Faux : $\sum x^n = \frac{1}{1-x}$ n'est pas bornée sur $]-1,1[$.
