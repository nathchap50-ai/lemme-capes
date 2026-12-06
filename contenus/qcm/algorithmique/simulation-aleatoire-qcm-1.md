---
id: simulation-aleatoire-qcm-1
notions: [simulation-aleatoire]
geste: rappeler
difficulte: 1
duree: 2
confusions: [randint-borne-exclue]
origine: lemme
relecture: a-relire
---

## Question
Après `from random import randint`, quelles affirmations sur `randint(1, 6)` sont vraies ?

## Choix
- [x] Elle peut renvoyer 6.
  > Les deux bornes sont comprises.
- [x] Chaque entier de 1 à 6 est renvoyé avec la probabilité $\frac{1}{6}$.
  > La loi est uniforme sur $\llbracket 1, 6 \rrbracket$.
- [ ] Elle peut renvoyer 0.
  > Les valeurs vont de 1 à 6.
- [ ] Elle parcourt les mêmes valeurs que `range(1, 6)`.
  > `range(1, 6)` s'arrête à 5, alors que `randint(1, 6)` peut renvoyer 6.
