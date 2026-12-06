---
id: suites-generalites-qcm-1
notions: [suites-generalites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)_{n\in\mathbb{N}}$ une suite de réels non nuls telle que, pour tout $n\in\mathbb{N}$, $\dfrac{u_{n+1}}{u_n} \geq 1$. Que peut-on affirmer ?

## Choix
- [ ] $(u_n)$ est croissante.
  > Faux si les termes sont négatifs : pour $u_n = -2^n$, le quotient vaut $2$ et la suite est strictement décroissante.
- [x] $(u_n)$ est croissante si $u_0 > 0$.
  > Le quotient est strictement positif, donc $u_{n+1}$ a le signe de $u_n$ : par récurrence, tous les termes sont strictement positifs, et alors $u_{n+1} - u_n = u_n\left(\frac{u_{n+1}}{u_n} - 1\right) \geq 0$.
- [x] $(u_n)$ est monotone.
  > Tous les termes ont le signe de $u_0$. Si $u_0 > 0$, la suite est croissante ; si $u_0 < 0$, $u_{n+1} - u_n = u_n\left(\frac{u_{n+1}}{u_n} - 1\right) \leq 0$ et elle est décroissante.
- [ ] $(u_n)$ est bornée.
  > $u_n = 2^n$ vérifie l'hypothèse et n'est pas majorée.
