---
id: boucles-qcm-1
notions: [boucles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [range-decalage]
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces boucles exécutent leur bloc exactement 5 fois ?

## Choix
- [x] `for k in range(5):`
  > `k` prend les valeurs 0, 1, 2, 3, 4.
- [x] `for k in range(1, 6):`
  > `k` prend les valeurs 1 à 5 : $6 - 1 = 5$ valeurs.
- [ ] `for k in range(1, 5):`
  > `k` s'arrête à 4 : 4 passages.
- [x] `for x in [2, 4, 6, 8, 10]:`
  > Un passage par élément de la liste.
- [ ] `for k in range(0, 5, 2):`
  > Avec un pas de 2, `k` prend les valeurs 0, 2 et 4 : 3 passages.
