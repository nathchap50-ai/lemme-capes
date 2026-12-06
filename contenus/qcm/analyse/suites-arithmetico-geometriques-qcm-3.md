---
id: suites-arithmetico-geometriques-qcm-3
notions: [suites-arithmetico-geometriques]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $a \neq 1$ et $b$ deux réels, $\ell = \frac{b}{1-a}$, et $(u_n)$ définie par $u_0 \in \mathbb{R}$ et $u_{n+1} = a u_n + b$. Quelles affirmations sont vraies ?

## Choix
- [x] Si $|a| < 1$, $(u_n)$ converge vers $\ell$ quel que soit $u_0$.
  > $u_n = a^n(u_0 - \ell) + \ell$ et $a^n \to 0$.
- [ ] Si $a > 1$, $(u_n)$ tend vers $+\infty$.
  > Pas toujours : si $u_0 = \ell$ la suite est constante, et si $u_0 < \ell$ elle tend vers $-\infty$.
- [x] Si $u_0 = \ell$, la suite est constante.
  > Alors $u_n - \ell = a^n \times 0 = 0$ pour tout $n$.
- [ ] Si $a = -1$, $(u_n)$ n'a jamais de limite.
  > Si $u_0 = \ell = \frac b2$, la suite est constante, donc convergente. Pour $u_0 \neq \ell$, elle oscille entre deux valeurs et n'a pas de limite.
