---
id: regle-de-dalembert-qcm-1
notions: [regle-de-dalembert]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [rapport-inferieur-a-un-donc-converge]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite de réels strictement positifs telle que $\dfrac{u_{n+1}}{u_n}<1$ pour tout $n$. Que peux-tu affirmer ?

## Choix
- [ ] La série $\sum u_n$ converge.
  > Faux : $u_n=\frac1n$ vérifie $\frac{u_{n+1}}{u_n}=\frac{n}{n+1}<1$, et $\sum\frac1n$ diverge.
- [x] La suite $(u_n)$ est strictement décroissante.
  > Juste : $u_{n+1}<u_n$ pour tout $n$, puisque $u_n>0$.
- [ ] La suite $(u_n)$ tend vers $0$.
  > Faux : $u_n=1+\frac1{n+1}$ est strictement décroissante et tend vers $1$.
- [x] La série $\sum u_n$ converge s'il existe $q<1$ tel que $\frac{u_{n+1}}{u_n}\leq q$ pour tout $n$.
  > Juste : alors $u_n\leq u_0q^n$, et on compare à une série géométrique convergente.
