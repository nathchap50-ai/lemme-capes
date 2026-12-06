---
id: series-entieres-rayon-qcm-3
notions: [series-entieres-rayon]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [rayon-ensemble-de-convergence]
origine: lemme
relecture: a-relire
---

## Question
Une série entière réelle $\sum a_n x^n$ a pour rayon de convergence $R = 1$. Quelles affirmations sont vraies ?

## Choix
- [ ] La série converge pour tout $x \in [-1, 1]$.
  > Faux : $\sum x^n$ a pour rayon $1$ et diverge en $1$ et en $-1$.
- [x] La série diverge pour tout $x$ tel que $|x| > 1$.
  > Juste : pour $|x| > R$, la suite $(a_n x^n)$ n'est pas bornée, donc la série diverge grossièrement.
- [ ] Si la série converge en $x = -1$, elle converge en $x = 1$.
  > Faux : $\sum \frac{x^n}{n}$ converge en $-1$ (série alternée) et diverge en $1$ (série harmonique).
- [x] La série converge absolument pour tout $x \in \,]-1, 1[$.
  > Juste : c'est la conséquence du lemme d'Abel à l'intérieur de l'intervalle ouvert de convergence.
