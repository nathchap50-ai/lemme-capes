---
id: series-reference-qcm-3
notions: [series-reference]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [riemann-exposant-variable]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la nature de la série $\sum_{n\geq1}\dfrac{1}{n^{1+1/n}}$ ?

## Choix
- [ ] Elle converge, car $1+\frac1n>1$ pour tout $n\geq1$ : c'est une série de Riemann convergente.
  > Faux : le critère de Riemann porte sur un exposant constant. Ici l'exposant tend vers $1$.
- [x] Elle diverge, car son terme général est minoré par $\frac{1}{2n}$.
  > Juste : $n^{1/n}\leq2$ (car $n\leq2^n$), donc $\frac{1}{n^{1+1/n}}=\frac{1}{n\cdot n^{1/n}}\geq\frac{1}{2n}$ ; les sommes partielles sont minorées par $\frac12H_N$, qui tend vers $+\infty$.
- [ ] Elle converge, car son terme général tend vers $0$.
  > Faux : la condition $u_n\to0$ est nécessaire, pas suffisante.
- [ ] Elle diverge grossièrement.
  > Faux : le terme général tend vers $0$. La divergence vient de la comparaison avec la série harmonique.
