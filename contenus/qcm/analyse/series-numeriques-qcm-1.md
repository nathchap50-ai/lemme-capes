---
id: series-numeriques-qcm-1
notions: [series-numeriques]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [terme-general-vers-zero-donc-converge]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle qui tend vers $0$. Que peux-tu affirmer sur la série $\sum u_n$ ?

## Choix
- [ ] Elle converge.
  > Faux : $\frac1n\to0$ mais la série harmonique $\sum\frac1n$ diverge. La condition $u_n\to0$ est nécessaire, pas suffisante.
- [ ] Elle converge si de plus $(u_n)$ est décroissante.
  > Faux : $\left(\frac1n\right)$ est décroissante, tend vers $0$, et $\sum\frac1n$ diverge.
- [x] On ne peut pas conclure sans information supplémentaire.
  > Juste : $\sum\frac1{n^2}$ converge, $\sum\frac1n$ diverge, et dans les deux cas le terme général tend vers $0$.
- [ ] Elle diverge.
  > Faux : $\sum\frac{1}{n(n+1)}$ converge (somme $1$, par télescopage) et son terme général tend vers $0$.
