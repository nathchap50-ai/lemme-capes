---
id: sommes-de-riemann-qcm-1
notions: [sommes-de-riemann]
geste: appliquer
difficulte: 2
duree: 3
confusions: [somme-de-n-termes-tendant-vers-zero]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la limite de $S_n=\displaystyle\sum_{k=1}^n\frac{1}{\sqrt{n^2+kn}}$ quand $n\to+\infty$ ?

## Choix
- [ ] $0$, car chaque terme tend vers $0$.
  > Faux : le nombre de termes, $n$, dépend de $n$. On ne peut pas passer à la limite terme à terme.
- [ ] $+\infty$, car on somme $n$ termes positifs.
  > Faux : chaque terme est majoré par $\frac1n$, donc $0\leq S_n\leq 1$.
- [x] $2(\sqrt2-1)$
  > Juste : $S_n=\frac1n\sum_{k=1}^n\frac1{\sqrt{1+k/n}}$ est une somme de Riemann de $x\mapsto\frac1{\sqrt{1+x}}$, continue sur $[0,1]$ ; la limite est $\left[2\sqrt{1+x}\right]_0^1=2\sqrt2-2$.
- [ ] $1$
  > Faux : c'est la limite de $\frac1n\sum_{k=1}^n1$, obtenue en oubliant le facteur $\frac1{\sqrt{1+k/n}}$, qui est strictement inférieur à $1$.
