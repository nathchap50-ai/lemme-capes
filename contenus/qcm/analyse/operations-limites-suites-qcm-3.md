---
id: operations-limites-suites-qcm-3
notions: [operations-limites-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite qui converge vers $0$. Quelles affirmations sont vraies ?

## Choix
- [x] Pour toute suite bornée $(v_n)$, $u_n v_n \to 0$.
  > $|u_n v_n| \leq M|u_n| \to 0$ si $|v_n| \leq M$.
- [ ] Pour toute suite $(v_n)$, $u_n v_n \to 0$.
  > Forme $0 \times \infty$ possible : $u_n = \frac1n$ et $v_n = n^2$ donnent $u_n v_n = n \to +\infty$.
- [ ] Si $u_n \neq 0$ pour tout $n$, alors $\frac{1}{u_n} \to +\infty$ ou $\frac{1}{u_n} \to -\infty$.
  > Il faut un signe constant à partir d'un rang : pour $u_n = \frac{(-1)^n}{n}$, $\frac{1}{u_n} = (-1)^n n$ n'a pas de limite.
- [x] $|u_n| \to 0$.
  > $\big||u_n| - 0\big| = |u_n - 0|$ : c'est la même condition.
