---
notions: [tableur]
origine: lemme
relecture: a-relire
---

## Référence relative {#relative}
`B2` est décalée à la recopie : `=B2+1` en `B3` devient `=B3+1` en `B4`.

## Référence absolue {#absolue}
`$E$1` ne change pas à la recopie : c'est la bonne écriture pour un paramètre saisi dans une cellule.

## Référence mixte {#mixte}
`$E1` bloque la colonne, `E$1` bloque la ligne. Utile pour une table à double entrée : `=$A2*B$1`.

## La suite $u_0 = 2$, $u_{n+1} = 0{,}5\,u_n + 3$ au tableur {#suite}
`A2` : 0 ; `A3` : `=A2+1` ; `B2` : 2 ; `B3` : `=0,5*B2+3` ; puis recopier la ligne 3 vers le bas.

## Dans quelle ligne est $u_n$ ? {#decalage}
Si $u_0$ est en ligne 2, $u_n$ est en ligne $n + 2$.

## Formule ou valeur ? {#formule}
Une formule commence par `=` et se recalcule quand les cellules utilisées changent ; une valeur tapée à la main ne se met pas à jour.
