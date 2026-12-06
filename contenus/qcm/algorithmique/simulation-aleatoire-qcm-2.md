---
id: simulation-aleatoire-qcm-2
notions: [simulation-aleatoire]
geste: verifier-hypotheses
difficulte: 1
duree: 3
confusions: [tirage-unique-pour-somme]
origine: lemme
relecture: a-relire
---

## Question
Quelles expressions simulent correctement la somme des résultats de deux dés équilibrés lancés indépendamment ?

## Choix
- [x] `randint(1, 6) + randint(1, 6)`
  > Deux appels, donc deux tirages indépendants.
- [ ] `randint(2, 12)`
  > Loi uniforme sur $\llbracket 2, 12 \rrbracket$ : $P(7) = \frac{1}{11}$, alors qu'avec deux dés $P(7) = \frac{6}{36} = \frac{1}{6}$.
- [ ] `2 * randint(1, 6)`
  > Elle ne prend que des valeurs paires : c'est le double d'un seul dé.
- [ ] `d + d`, après `d = randint(1, 6)`
  > Un seul tirage, réutilisé : c'est encore le double d'un dé.
