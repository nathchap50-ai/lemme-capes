---
id: theoreme-bezout-qcm-3
notions: [theoreme-bezout]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $n \in \mathbb{Z}$. Que vaut $\operatorname{pgcd}(2n + 1, 3n + 2)$ ?

## Choix
- [x] $1$ pour tout $n$.
  > Juste : $3(2n + 1) - 2(3n + 2) = -1$, donc $(2n + 1) \times 3 + (3n + 2) \times (-2) = -1$, et en changeant les signes on obtient une relation de Bézout égale à $1$.
- [ ] Cela dépend de la parité de $n$.
  > Faux : la relation $3(2n + 1) - 2(3n + 2) = -1$ vaut pour tout $n$.
- [ ] $2n + 1$
  > Faux : pour $n = 1$, $\operatorname{pgcd}(3, 5) = 1 \neq 3$.
- [ ] $1$ seulement si $2n + 1$ est premier.
  > Faux : pour $n = 4$, $2n + 1 = 9$ n'est pas premier et $\operatorname{pgcd}(9, 14) = 1$.
