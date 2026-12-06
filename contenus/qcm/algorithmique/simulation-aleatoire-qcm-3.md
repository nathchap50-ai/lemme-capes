---
id: simulation-aleatoire-qcm-3
notions: [simulation-aleatoire]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Après `from random import random, randint`, quels tests sont vrais avec une probabilité égale à $0{,}3$ ?

## Choix
- [x] `random() < 0.3`
  > Pour la loi uniforme sur $[0, 1[$, $P(X < 0{,}3) = 0{,}3$.
- [x] `random() >= 0.7`
  > $P(X \geq 0{,}7) = 1 - 0{,}7 = 0{,}3$.
- [ ] `random() == 0.3`
  > Pour une loi uniforme sur un intervalle, la probabilité d'une valeur précise est nulle (en pratique, quasi nulle).
- [ ] `randint(0, 10) < 3`
  > Trois valeurs favorables (0, 1, 2) sur onze : la probabilité est $\frac{3}{11} \neq 0{,}3$.
