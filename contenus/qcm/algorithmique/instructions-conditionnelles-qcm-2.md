---
id: instructions-conditionnelles-qcm-2
notions: [instructions-conditionnelles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [de-morgan-sans-echange]
origine: lemme
relecture: a-relire
---

## Question
On veut une condition vraie exactement quand le flottant `x` **n'appartient pas** à $]0, 1[$. Quelles conditions conviennent ?

## Choix
- [x] `x <= 0 or x >= 1`
  > Négation de `0 < x and x < 1` : on nie chaque comparaison et on remplace `and` par `or`.
- [ ] `x <= 0 and x >= 1`
  > Cette condition n'est jamais vraie : il faut échanger `and` et `or`.
- [x] `not (0 < x and x < 1)`
  > C'est la négation écrite directement.
- [ ] `x < 0 or x > 1`
  > Elle est fausse pour `x = 0` et `x = 1`, qui n'appartiennent pas à $]0, 1[$ : la négation de `<` est `>=`.
