---
id: limite-monotone-suites-qcm-1
notions: [limite-monotone-suites]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite croissante telle que $u_n \leq 3$ pour tout $n$. Quelles affirmations sont vraies ?

## Choix
- [ ] $(u_n)$ converge vers $3$.
  > $3$ est un majorant, pas forcément le plus petit : $u_n = 1 - \frac{1}{n+1}$ tend vers $1$.
- [x] $(u_n)$ converge vers un réel $\ell \leq 3$.
  > Théorème de la limite monotone, puis passage à la limite dans $u_n \leq 3$.
- [x] Pour tout $n$, $u_n \leq \lim\limits_{p\to+\infty} u_p$.
  > La limite d'une suite croissante est la borne supérieure de ses termes.
- [ ] $(u_n)$ peut tendre vers $+\infty$.
  > Une suite majorée par $3$ ne peut pas dépasser $3$.
