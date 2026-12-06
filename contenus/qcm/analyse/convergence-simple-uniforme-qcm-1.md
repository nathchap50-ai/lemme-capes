---
id: convergence-simple-uniforme-qcm-1
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [convergence-simple-donc-uniforme, uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Question
Pour $n \in \mathbb{N}$ et $x \in [0,1[$, on pose $f_n(x) = x^n$. Quelles affirmations sont vraies ?

## Choix
- [x] $(f_n)$ converge simplement vers la fonction nulle sur $[0,1[$.
  > Juste : pour $x \in [0,1[$ fixé, $x^n \to 0$ (suite géométrique de raison $x \in [0,1[$).
- [ ] $(f_n)$ converge uniformément vers la fonction nulle sur $[0,1[$, puisque $x^n \to 0$ pour chaque $x$.
  > Faux : c'est la convergence simple, pas uniforme. Pour tout $n$, $\sup_{[0,1[} x^n = 1$ (la borne est approchée quand $x \to 1^-$).
- [x] $(f_n)$ converge uniformément vers la fonction nulle sur $\left[0, \frac12\right]$.
  > Juste : $\sup_{[0,1/2]} x^n = \frac{1}{2^n} \to 0$.
- [ ] Comme la convergence est uniforme sur $[0,a]$ pour tout $a < 1$, elle est uniforme sur $[0,1[$.
  > Faux : la convergence uniforme passe à une réunion finie d'ensembles, pas à la réunion infinie $\bigcup_{a<1} [0,a] = [0,1[$.
