---
id: suites-recurrentes-qcm-2
notions: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [passage-limite-sans-convergence]
origine: lemme
relecture: a-relire
---

## Question
On pose $u_0 = 3$ et $u_{n+1} = u_n^2 - 2$. Un élève écrit : « la limite $\ell$ vérifie $\ell = \ell^2 - 2$, donc $\ell = 2$ ou $\ell = -1$ ». Que penser ?

## Choix
- [ ] La suite converge vers $2$, car $u_n \geq 2$ pour tout $n$ et $-1$ est donc exclu.
  > Faux : l'élimination de $-1$ est correcte, mais rien ne prouve que la suite converge. En fait elle tend vers $+\infty$.
- [x] Le raisonnement est incorrect : il suppose la convergence. Ici $u_{n+1} - u_n = (u_n - 2)(u_n + 1) > 0$ dès que $u_n > 2$, et la suite tend vers $+\infty$.
  > Juste : par récurrence $u_n \geq 3$, donc $u_{n+1} - u_n \geq 1 \cdot 4 = 4$ et $u_n \geq 3 + 4n$.
- [ ] La suite converge vers $-1$, seul point fixe attractif.
  > Faux : $u_n \geq 3$ pour tout $n$ (récurrence : si $u_n \geq 3$, $u_{n+1} \geq 9 - 2 = 7 \geq 3$), donc aucune limite négative n'est possible.
- [ ] On ne peut rien dire sans calculer $u_n$ explicitement.
  > Faux : la minoration $u_{n+1} - u_n \geq 4$ suffit à conclure que $u_n \to +\infty$.
