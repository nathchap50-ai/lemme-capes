---
notions: [simulation-aleatoire]
origine: lemme
relecture: a-relire
---

## Que renvoie `random()` ? {#random}
Un flottant pris au hasard dans $[0, 1[$, selon la loi uniforme.

## Que renvoie `randint(a, b)` ? {#randint}
Un entier de $\llbracket a, b \rrbracket$, **bornes comprises**, chaque valeur avec la probabilité $\frac{1}{b - a + 1}$.

## Simuler une épreuve de Bernoulli de paramètre $p$ {#bernoulli}
Le test `random() < p` est vrai avec la probabilité $p$.

## Fréquence et probabilité {#frequence}
La fréquence observée fluctue d'une simulation à l'autre ; la loi des grands nombres dit qu'elle s'approche de la probabilité quand le nombre d'essais grandit.

## Simuler la somme de deux dés {#deux-des}
`randint(1, 6) + randint(1, 6)`. `randint(2, 12)` serait uniforme : $P(7) = \frac{1}{11}$ au lieu de $\frac{1}{6}$.

## `d = randint(1, 6)` puis `d + d` {#independance}
Ce n'est pas la somme de deux dés : c'est le double d'un seul tirage, toujours pair. Deux tirages indépendants demandent deux appels.
