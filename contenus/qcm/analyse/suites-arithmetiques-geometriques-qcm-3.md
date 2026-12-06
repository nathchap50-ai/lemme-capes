---
id: suites-arithmetiques-geometriques-qcm-3
notions: [suites-arithmetiques-geometriques]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [geometrique-toujours-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite géométrique de raison $q$ et de premier terme $u_0 \neq 0$. Quelles affirmations sont vraies ?

## Choix
- [ ] $(u_n)$ admet toujours une limite, finie ou infinie.
  > Faux pour $q \leq -1$. Avec $u_0 = 3$ et $q = -4$ : $u_{2n} = 3 \cdot 16^n \to +\infty$ et $u_{2n+1} = -12\cdot 16^n \to -\infty$.
- [ ] Si $q > 1$, $(u_n)$ tend vers $+\infty$.
  > Seulement si $u_0 > 0$ ; pour $u_0 < 0$, $u_n = u_0 q^n \to -\infty$.
- [x] Si $|q| < 1$, $(u_n)$ converge vers $0$.
  > $|u_n| = |u_0|\,|q|^n \to 0$.
- [x] Si $q < -1$, $(u_n)$ n'a pas de limite.
  > $|u_n| \to +\infty$ et les termes changent de signe à chaque rang : ni limite finie, ni $+\infty$, ni $-\infty$.
