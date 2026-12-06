---
notions: [instructions-conditionnelles]
origine: lemme
relecture: a-relire
---

## Dans `if … elif … else`, quels blocs sont exécutés ? {#ordre}
Les conditions sont examinées dans l'ordre ; seul le **premier** bloc dont la condition est vraie est exécuté. `else` couvre tous les cas restants.

## Négation de `a < x and x < b` {#de-morgan}
`x <= a or x >= b` : on nie chaque comparaison et on échange `and` et `or` (lois de De Morgan).

## Qu'est-ce qui délimite un bloc en Python ? {#indentation}
L'indentation. Une ligne alignée sur le `if` n'est pas dans son bloc : elle est exécutée que la condition soit vraie ou non.

## Années bissextiles : la règle et l'ordre des tests {#bissextile}
Bissextile si divisible par 400, ou par 4 sans l'être par 100. On teste d'abord 400, puis 100, puis 4 : sinon 1900 serait déclarée bissextile.

## Pourquoi `if x = 3:` est-il refusé ? {#egalite}
`=` est l'affectation ; le test d'égalité s'écrit `if x == 3:`.
