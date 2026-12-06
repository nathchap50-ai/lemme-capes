---
id: series-de-fonctions-qcm-2
notions: [series-de-fonctions]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Question
On considère la série géométrique $\sum_{n \geq 0} x^n$, pour $x \in \,]-1,1[$. Quelles affirmations sont vraies ?

## Choix
- [x] Elle converge normalement sur $[-a,a]$ pour tout $a \in [0,1[$.
  > Juste : $\sup_{[-a,a]} |x^n| = a^n$ et $\sum a^n$ converge.
- [ ] Elle converge normalement sur $]-1,1[$.
  > Faux : $\sup_{]-1,1[} |x^n| = 1$ et $\sum 1$ diverge.
- [ ] Elle converge uniformément sur $]-1,1[$, puisqu'elle converge normalement sur tout segment de $]-1,1[$.
  > Faux : si elle convergeait uniformément, $(x^n)$ tendrait uniformément vers $0$ sur $]-1,1[$, or $\sup |x^n| = 1$. La convergence sur tout segment ne passe pas à l'intervalle entier.
- [x] Sa somme est continue sur $]-1,1[$.
  > Juste : les termes sont continus et la convergence est uniforme sur tout segment de $]-1,1[$, ce qui suffit (on retrouve d'ailleurs $\frac{1}{1-x}$).
