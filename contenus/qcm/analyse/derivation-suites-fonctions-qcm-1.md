---
id: derivation-suites-fonctions-qcm-1
notions: [derivation-suites-fonctions]
geste: rappeler
difficulte: 1
duree: 2
confusions: [uniforme-donc-derivee-converge]
origine: lemme
relecture: a-relire
---

## Question
Soit $(f_n)$ une suite de fonctions de classe $C^1$ sur un intervalle $I$. Quelles hypothèses permettent de conclure que la limite $f$ est de classe $C^1$ et que $f' = \lim f_n'$ ?

## Choix
- [ ] $(f_n)$ converge uniformément sur $I$.
  > Faux : $\sqrt{x^2 + 1/n^2}$ converge uniformément vers $|x|$, non dérivable en $0$.
- [ ] $(f_n)$ converge uniformément sur $I$ et $(f_n')$ converge simplement sur $I$.
  > Faux : $\frac{x}{1 + n^2x^2}$ converge uniformément vers $0$, ses dérivées convergent simplement vers une fonction qui vaut $1$ en $0$, alors que $f'(0) = 0$.
- [x] $(f_n)$ converge simplement sur $I$ et $(f_n')$ converge uniformément sur tout segment de $I$.
  > Juste : c'est l'énoncé du théorème (il suffit même que $(f_n)$ converge en un point).
- [x] $(f_n(x_0))$ converge pour un $x_0 \in I$ et $(f_n')$ converge uniformément sur $I$.
  > Juste : la convergence uniforme sur $I$ entraîne la convergence uniforme sur tout segment de $I$, et la convergence en un point suffit.
