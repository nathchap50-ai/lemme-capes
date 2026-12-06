---
id: pgcd-ppcm-qcm-3
notions: [pgcd-ppcm]
geste: rappeler
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On considère les entiers $6$, $10$ et $15$. Quelles affirmations sont justes ?

## Choix
- [x] Leur PGCD vaut $1$.
  > Juste : aucun premier ne divise les trois ($2 \nmid 15$, $3 \nmid 10$, $5 \nmid 6$).
- [ ] Ils sont premiers entre eux deux à deux.
  > Faux : $\operatorname{pgcd}(6, 10) = 2$, $\operatorname{pgcd}(6, 15) = 3$, $\operatorname{pgcd}(10, 15) = 5$.
- [x] Leur PPCM vaut $30$.
  > Juste : $30 = 2 \times 3 \times 5$ est multiple des trois, et tout multiple commun est divisible par $2$, $3$ et $5$.
- [ ] Le produit de leur PGCD et de leur PPCM vaut $6 \times 10 \times 15$.
  > Faux : $1 \times 30 = 30 \neq 900$. La formule $\operatorname{pgcd} \times \operatorname{ppcm} = ab$ ne vaut que pour deux entiers.
