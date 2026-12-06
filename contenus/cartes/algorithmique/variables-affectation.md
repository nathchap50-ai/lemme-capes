---
notions: [variables-affectation]
origine: lemme
relecture: a-relire
---

## Comment Python exécute-t-il `x = expression` ? {#execution}
Il évalue d'abord l'expression de droite avec les valeurs actuelles, puis range le résultat dans `x` ; l'ancienne valeur est perdue. `x = x + 1` n'est pas une équation.

## Échanger les valeurs de `a` et `b` {#echange}
`c = a`, puis `a = b`, puis `b = c` ; ou l'affectation simultanée `a, b = b, a`. La suite `a = b`, `b = a` donne à `a` et `b` la valeur de `b`.

## `=` et `==` {#egal}
`=` affecte une valeur ; `==` compare deux valeurs et renvoie `True` ou `False`. `if x = 3:` est refusé par Python.

## Que valent `7 / 2`, `4 / 2`, `7 // 2` et `7 % 2` ? {#division}
`3.5`, `2.0` (la division `/` renvoie toujours un flottant), `3` (quotient entier) et `1` (reste).

## Pourquoi `0.1 + 0.2 == 0.3` vaut-il `False` ? {#flottants}
$0{,}1$ n'a pas d'écriture binaire finie : les flottants sont des valeurs approchées. On compare avec `abs(x - y) < 1e-9`.

## Que renvoie `input` ? {#input}
Une chaîne de caractères. Pour un entier, on écrit `n = int(input("n ?"))`.
