---
notions: [listes-python]
origine: lemme
relecture: a-relire
---

## Indices d'une liste `L` {#indices}
De `0` à `len(L) - 1`. Le premier élément est `L[0]`, le dernier `L[-1]` (ou `L[len(L) - 1]`) ; `L[len(L)]` provoque une erreur.

## Trois façons de construire une liste {#construction}
En extension (`[2, 3, 5, 7]`), par ajouts successifs (`L = []` puis `L.append(x)` dans une boucle), en compréhension (`[k ** 2 for k in range(10)]`).

## Les diviseurs de 30 en une ligne {#comprehension}
`[k for k in range(1, 31) if 30 % k == 0]`, qui vaut `[1, 2, 3, 5, 6, 10, 15, 30]`.

## Après `M = L`, a-t-on deux listes ? {#alias}
Non : `M` et `L` désignent la même liste, et modifier `M[0]` modifie `L[0]`. Pour une copie : `M = list(L)`.

## `L.append(x)` et `L + [x]` {#append}
`L.append(x)` modifie `L` ; `L + [x]` crée une nouvelle liste et laisse `L` inchangée.

## Où ranger $u_n$ si la suite commence à $u_1$ ? {#decalage}
À l'indice $n - 1$. Si elle commence à $u_0$, $u_n$ est à l'indice $n$ et la liste $u_0, \dots, u_n$ a $n + 1$ éléments.
