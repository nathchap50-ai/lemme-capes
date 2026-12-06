---
id: series-termes-positifs-qcm-1
notions: [series-termes-positifs]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [comparaison-sans-signe]
origine: lemme
relecture: a-relire
---

## Question
Soient $(u_n)$ et $(v_n)$ deux suites réelles telles que $u_n\leq v_n$ pour tout $n$, et telles que $\sum v_n$ converge. Que peux-tu affirmer ?

## Choix
- [ ] $\sum u_n$ converge.
  > Faux : $u_n=-\frac1n\leq\frac1{n^2}=v_n$, $\sum v_n$ converge et $\sum u_n$ diverge. Il manque l'hypothèse $u_n\geq0$.
- [x] $\sum u_n$ converge si de plus $u_n\geq0$ pour tout $n$.
  > Juste : c'est le théorème de comparaison des séries à termes positifs.
- [ ] $\sum u_n$ diverge.
  > Faux : avec $u_n=0$, la série $\sum u_n$ converge.
- [ ] $\sum_{n=0}^{+\infty}u_n\leq\sum_{n=0}^{+\infty}v_n$.
  > Faux en général : le membre de gauche n'existe pas forcément. L'inégalité vaut quand les deux séries convergent.
