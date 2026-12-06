---
notions: [propriete-archimede-partie-entiere]
origine: lemme
relecture: a-relire
---

## Énoncer la propriété d'Archimède {#archimede}
Pour tous réels $x > 0$ et $y$, il existe $n \in \mathbb{N}$ tel que $nx > y$.

## Définir la partie entière d'un réel $x$ {#partie-entiere}
L'unique entier relatif $n$ tel que $n \leq x < n + 1$, noté $\lfloor x \rfloor$. Caractérisation équivalente : $x - 1 < \lfloor x \rfloor \leq x$.

## $\lfloor 3{,}7 \rfloor$, $\lfloor -3{,}7 \rfloor$, $\lfloor -3 \rfloor$ {#exemples}
$3$, $-4$ et $-3$. Pour un négatif non entier, la partie entière n'est pas la troncature.

## Propriétés de calcul de la partie entière {#calcul}
$\lfloor x + k \rfloor = \lfloor x \rfloor + k$ pour $k \in \mathbb{Z}$. En général $\lfloor x + y \rfloor \neq \lfloor x \rfloor + \lfloor y \rfloor$ ($x = y = 0{,}5$) ; on a seulement $\lfloor x \rfloor + \lfloor y \rfloor \leq \lfloor x + y \rfloor \leq \lfloor x \rfloor + \lfloor y \rfloor + 1$.

## Idée de la preuve d'Archimède {#preuve}
Sinon $\{nx \mid n \in \mathbb{N}\}$ est non vide et majorée par $y$ ; sa borne supérieure $M$ vérifie : il existe $n$ avec $nx > M - x$, d'où $(n + 1)x > M$, contradiction.

## Archimède ou partie entière : lequel vient d'abord ? {#ordre}
Archimède (conséquence de la borne supérieure) donne l'existence de la partie entière. Démontrer Archimède avec la partie entière est circulaire.
