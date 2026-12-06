---
id: relations-equivalence-qcm-1
notions: [relations-equivalence]
geste: verifier-hypotheses
difficulte: 1
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces relations sont des relations d'équivalence ?

## Choix
- [x] Sur $\mathbb{Z}$ : $a \sim b \iff 3 \mid a - b$.
  > C'est la congruence modulo $3$ : réflexive ($3 \mid 0$), symétrique ($3 \mid -(a - b)$), transitive ($a - c = (a - b) + (b - c)$).
- [ ] Sur $\mathbb{R}$ : $x \sim y \iff |x - y| \leq 1$.
  > Réflexive et symétrique, mais pas transitive : $0 \sim 1$ et $1 \sim 2$, mais $|0 - 2| = 2$.
- [x] Sur $\mathbb{R}$ : $x \sim y \iff x^2 = y^2$.
  > Elle s'écrit $f(x) = f(y)$ avec $f(x) = x^2$, ce qui donne les trois propriétés. Les classes sont les $\{x, -x\}$.
- [ ] Sur $\mathbb{Z}$ : $a \sim b \iff a \mid b$.
  > Pas symétrique : $1 \mid 2$ mais $2 \nmid 1$.
