---
id: comparaison-gendarmes-qcm-2
notions: [comparaison-gendarmes]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [gendarmes-limites-differentes]
origine: lemme
relecture: a-relire
---

## Question
On suppose que pour tout $n$, $u_n \leq w_n \leq v_n$, avec $u_n \to 0$ et $v_n \to 1$. Quelles affirmations sont vraies ?

## Choix
- [ ] $(w_n)$ converge vers un réel de $[0,1]$.
  > Rien ne garantit la convergence : $u_n = 0$, $v_n = 1$ et $w_n = \frac{1 + (-1)^n}{2}$, qui vaut alternativement $0$ et $1$.
- [x] Si $(w_n)$ converge, sa limite appartient à $[0,1]$.
  > Si la limite $L$ existe, le passage à la limite dans $u_n \leq w_n$ et $w_n \leq v_n$ donne $0 \leq L \leq 1$.
- [ ] $(w_n)$ converge vers $\frac12$.
  > Aucune raison : $w_n = u_n$ converge vers $0$, par exemple.
- [x] $(w_n)$ est bornée.
  > Les suites $(u_n)$ et $(v_n)$ convergent, donc sont bornées : $w_n \geq u_n \geq m$ et $w_n \leq v_n \leq M$.
