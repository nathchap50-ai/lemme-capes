---
id: combinaisons-qcm-2
notions: [combinaisons]
geste: rappeler
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $n\geq 2$ un entier. Quelles égalités sont vraies pour tout $k\in\llbracket 1,n-1\rrbracket$ ?

## Choix
- [x] $\binom{n}{k}=\binom{n}{n-k}$
  > Juste : le passage au complémentaire est une bijection entre parties à $k$ éléments et parties à $n-k$ éléments.
- [x] $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$
  > Juste : c'est la relation de Pascal, valable ici puisque $1\leq k\leq n-1$.
- [ ] $\binom{n+1}{k}=\binom{n}{k}+\binom{n}{k+1}$
  > Faux : la relation de Pascal donne $\binom{n+1}{k}=\binom{n}{k-1}+\binom{n}{k}$. Pour $n=3$ et $k=1$ : $\binom41=4$ alors que $\binom31+\binom32=6$.
- [ ] $k\binom{n}{k}=n\binom{n-1}{k}$
  > Faux : la bonne formule est $k\binom{n}{k}=n\binom{n-1}{k-1}$. Pour $n=3$, $k=1$ : $1\times 3=3$ alors que $3\binom21=6$.
