---
id: derivation-suites-fonctions-qcm-2
notions: [derivation-suites-fonctions]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [uniforme-donc-derivee-converge]
origine: lemme
relecture: a-relire
---

## Question
Pour $n \geq 1$ et $x \in \mathbb{R}$, on pose $f_n(x) = \dfrac{\sin(nx)}{n}$. Quelles affirmations sont vraies ?

## Choix
- [x] $(f_n)$ converge uniformément vers la fonction nulle sur $\mathbb{R}$.
  > Juste : $|f_n(x)| \leq \frac1n$ pour tout réel $x$.
- [ ] Par le théorème de dérivation, $(f_n')$ converge vers la fonction nulle.
  > Faux : le théorème ne dit rien de tel ; il suppose la convergence uniforme des dérivées, il ne la donne pas. Ici $f_n'(x) = \cos(nx)$.
- [x] $(f_n')$ ne converge pas simplement sur $\mathbb{R}$.
  > Juste : $f_n'(\pi) = \cos(n\pi) = (-1)^n$ n'a pas de limite.
- [ ] La limite de $(f_n)$ n'est pas dérivable, puisque les dérivées divergent.
  > Faux : la limite est la fonction nulle, dérivable. Le théorème donne une condition suffisante ; son hypothèse en défaut ne permet de rien conclure sur $f$.
