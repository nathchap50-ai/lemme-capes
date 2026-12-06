---
id: series-numeriques-qcm-3
notions: [series-numeriques]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $(u_n)$ et $(v_n)$ deux suites réelles telles que $\sum(u_n+v_n)$ converge. Que peux-tu affirmer ?

## Choix
- [ ] $\sum u_n$ et $\sum v_n$ convergent.
  > Faux : avec $u_n=1$ et $v_n=-1$, $\sum(u_n+v_n)=\sum0$ converge mais $\sum u_n$ et $\sum v_n$ divergent.
- [x] Si $\sum u_n$ converge, alors $\sum v_n$ converge.
  > Juste : $v_n=(u_n+v_n)-u_n$ est la différence des termes généraux de deux séries convergentes, on applique la linéarité.
- [x] $\sum u_n$ et $\sum v_n$ sont de même nature.
  > Juste : si l'une converge, l'autre aussi par l'argument précédent ; donc si l'une diverge, l'autre aussi.
- [ ] $\sum_{n=0}^{+\infty}(u_n+v_n)=\sum_{n=0}^{+\infty}u_n+\sum_{n=0}^{+\infty}v_n$ dans tous les cas.
  > Faux : l'égalité n'a de sens que si $\sum u_n$ et $\sum v_n$ convergent ; avec $u_n=1$, $v_n=-1$, le membre de droite n'existe pas.
