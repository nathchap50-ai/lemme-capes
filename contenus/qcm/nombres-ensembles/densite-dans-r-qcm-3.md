---
id: densite-dans-r-qcm-3
notions: [densite-dans-r]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On applique la preuve de la densité de $\mathbb{Q}$ à $a = 0{,}3$ et $b = 0{,}35$ : on cherche $q \in \mathbb{N}^*$ tel que $q(b - a) > 1$, puis on pose $p = \lfloor qa \rfloor + 1$. Quelles affirmations sont justes ?

## Choix
- [ ] $q = 20$ convient.
  > $20 \times 0{,}05 = 1$ : l'inégalité demandée est stricte.
- [x] $q = 21$ convient, et donne $p = 7$, d'où le rationnel $\frac{7}{21} = \frac{1}{3}$ dans $]a, b[$.
  > $21 \times 0{,}05 = 1{,}05 > 1$ ; $\lfloor 6{,}3 \rfloor + 1 = 7$ ; et $0{,}3 < 0{,}333\ldots < 0{,}35$.
- [x] La preuve garantit $qa < p < qb$.
  > $p \leq qa + 1 < qa + q(b - a) = qb$, et $p > qa$ par définition de la partie entière.
- [ ] Il n'y a qu'un nombre fini de rationnels dans $]a, b[$.
  > Il y en a une infinité : par exemple $0{,}3 + \frac{1}{100k}$ pour tout $k \geq 3$.
