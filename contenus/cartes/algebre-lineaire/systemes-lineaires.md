---
notions: [systemes-lineaires]
origine: lemme
relecture: a-relire
---

## Structure de l'ensemble des solutions de $AX=B$ {#structure}
Il est vide, ou de la forme $X_0+S_0$, où $X_0$ est une solution particulière et $S_0$ l'ensemble des solutions du système homogène $AX=0$.

## Système homogène {#homogene}
Les solutions de $AX=0$ contiennent $0$ et sont stables par combinaison linéaire. (Plus tard : c'est le noyau de $A$, de dimension $p-\operatorname{rg}A$.)

## Système de Cramer {#cramer}
Un système de $n$ équations à $n$ inconnues ayant une unique solution. Il l'est pour tout second membre dès que le système homogène n'a que la solution nulle (l'échelonnement donne alors $n$ pivots).

## Condition de compatibilité {#compatibilite}
$AX=B$ s'écrit $x_1C_1+\cdots+x_pC_p=B$ ($C_j$ colonnes de $A$) : il a des solutions si et seulement si $B$ est combinaison linéaire des colonnes de $A$.

## Plus d'inconnues que d'équations : une infinité de solutions ? {#inconnues}
Oui si le système est homogène (une inconnue au moins reste libre après échelonnement). Non en général : il peut être incompatible.
