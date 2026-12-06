---
id: listes-python-qcm-2
notions: [listes-python]
geste: appliquer
difficulte: 1
duree: 2
confusions: [range-decalage]
origine: lemme
relecture: a-relire
---

## Question
Que vaut `[k ** 2 for k in range(1, 5) if k % 2 == 1]` ?

## Choix
- [x] `[1, 9]`
  > `k` parcourt 1, 2, 3, 4 ; on garde les impairs 1 et 3, puis on les élève au carré.
- [ ] `[1, 9, 25]`
  > `range(1, 5)` s'arrête à 4 : 5 n'est pas parcouru.
- [ ] `[1, 4, 9, 16]`
  > Le filtre `if k % 2 == 1` ne garde que les `k` impairs.
- [ ] `[4, 16]`
  > `k % 2 == 1` sélectionne les impairs, pas les pairs.
