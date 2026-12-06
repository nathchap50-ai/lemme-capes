---
id: suites-arithmetico-geometriques-qcm-2
notions: [suites-arithmetico-geometriques]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [passage-limite-sans-convergence]
origine: lemme
relecture: a-relire
---

## Question
On pose $u_0 = 1$ et, pour tout $n\in\mathbb{N}$, $u_{n+1} = 2u_n + 1$. Que peut-on dire du comportement de $(u_n)$ ?

## Choix
- [ ] Elle converge vers $-1$, solution de $\ell = 2\ell + 1$.
  > Le point fixe n'est la limite que si la suite converge, ce qu'il faut prouver d'abord. Ici tous les termes sont positifs, une limite égale à $-1$ est impossible.
- [x] Elle tend vers $+\infty$.
  > $u_n + 1$ est géométrique de raison $2$ et de premier terme $2$, donc $u_n = 2^{n+1} - 1 \to +\infty$.
- [ ] Elle n'a pas de limite, car $2 > 1$.
  > Une raison $a > 1$ donne une limite infinie dès que $u_0 \neq \ell$ ; seule une raison $a \leq -1$ empêche toute limite.
- [ ] Elle converge, car elle est croissante.
  > Une suite croissante non majorée tend vers $+\infty$ ; c'est le cas ici.
