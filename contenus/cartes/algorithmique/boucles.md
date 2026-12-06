---
notions: [boucles]
origine: lemme
relecture: a-relire
---

## Quelles valeurs parcourent `range(n)` et `range(a, b)` ? {#range}
`range(n)` : $0, 1, \dots, n - 1$ ($n$ valeurs). `range(a, b)` : $a, \dots, b - 1$ ($b - a$ valeurs). La borne de droite est exclue.

## `for` ou `while` ? {#for-while}
`for` quand le nombre de passages est connu avant la boucle ; `while` quand on répète jusqu'à ce qu'une condition change (seuil, précision), en s'assurant que la boucle s'arrête.

## Qu'est-ce qu'un invariant de boucle ? {#invariant}
Une propriété vraie avant la boucle et conservée par chaque passage, donc vraie à la sortie. C'est un raisonnement par récurrence sur le nombre de passages.

## Qu'est-ce qu'un variant de boucle ? {#variant}
Une quantité entière positive qui décroît strictement à chaque passage d'une boucle `while` : elle garantit que la boucle s'arrête.

## Écrire la condition d'un `while` {#condition}
C'est la **négation** de la condition d'arrêt : pour s'arrêter au premier $n$ tel que $2^n > 1000$, on écrit `while 2 ** n <= 1000:`.

## Où initialiser un accumulateur ? {#accumulateur}
Avant la boucle. `s = 0` placé dans le `for` remet la somme à zéro à chaque passage.
