---
id: algorithme-euclide-qcm-1
notions: [algorithme-euclide]
geste: appliquer
difficulte: 1
duree: 3
confusions: [dernier-reste-nul]
origine: lemme
relecture: a-relire
---

## Question
On applique l'algorithme d'Euclide à $1071$ et $462$ : $1071 = 2 \times 462 + 147$, $462 = 3 \times 147 + 21$, $147 = 7 \times 21 + 0$. Que vaut $\operatorname{pgcd}(1071, 462)$ ?

## Choix
- [x] $21$
  > Juste : c'est le dernier reste non nul.
- [ ] $0$
  > Faux : $0$ est le reste qui arrête l'algorithme ; le PGCD est le reste précédent.
- [ ] $147$
  > Faux : $147$ ne divise pas $462$ ($462 = 3 \times 147 + 21$).
- [ ] $7$
  > Faux : $7$ est un quotient, pas un reste ; c'est un diviseur commun, mais pas le plus grand.
