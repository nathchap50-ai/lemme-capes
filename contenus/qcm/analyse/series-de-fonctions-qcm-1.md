---
id: series-de-fonctions-qcm-1
notions: [series-de-fonctions]
geste: rappeler
difficulte: 2
duree: 2
confusions: [convergence-uniforme-donc-normale]
origine: lemme
relecture: a-relire
---

## Question
Soit $\sum f_n$ une série de fonctions définies sur un intervalle $I$. Quelles implications sont vraies en général ?

## Choix
- [x] Convergence normale sur $I$ $\Rightarrow$ convergence uniforme sur $I$.
  > Juste : $|R_n(x)| \leq \sum_{k>n} \|f_k\|_\infty$, majorant indépendant de $x$ qui tend vers $0$.
- [ ] Convergence uniforme sur $I$ $\Rightarrow$ convergence normale sur $I$.
  > Faux : $\sum_{n \geq 1} \frac{(-1)^n}{n+x}$ converge uniformément sur $[0,+\infty[$ ($|R_n(x)| \leq \frac{1}{n+1}$), alors que $\sum \|f_n\|_\infty = \sum \frac1n$ diverge.
- [x] Convergence normale sur $I$ $\Rightarrow$ convergence absolue en tout point de $I$.
  > Juste : $|f_n(x)| \leq \|f_n\|_\infty$, et on compare deux séries à termes positifs.
- [ ] Convergence uniforme sur $I$ et convergence absolue en tout point $\Rightarrow$ convergence normale sur $I$.
  > Faux : avec des bosses à supports disjoints de hauteur $\frac1n$, $\sum |f_n|$ converge même uniformément, mais $\sum \|f_n\|_\infty = \sum \frac1n$ diverge.
