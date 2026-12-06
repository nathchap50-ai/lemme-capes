---
notions: [listes-arrangements]
origine: lemme
relecture: a-relire
---

## Nombre de $p$-listes d'éléments d'un ensemble à $n$ éléments {#p-listes}
$n^p$ : l'ordre compte et les répétitions sont permises (tirages successifs **avec** remise). C'est aussi le nombre d'applications d'un ensemble à $p$ éléments dans un ensemble à $n$ éléments.

## Nombre d'arrangements de $p$ éléments parmi $n$ {#arrangements}
$A_n^p=n(n-1)\cdots(n-p+1)=\dfrac{n!}{(n-p)!}$ si $p\leq n$, et $0$ si $p>n$. Ce sont les $p$-listes d'éléments distincts (tirages successifs **sans** remise), ou les injections d'un ensemble à $p$ éléments dans un ensemble à $n$ éléments.

## Nombre de permutations d'un ensemble à $n$ éléments {#permutations}
$n!$, avec la convention $0!=1$.

## Combien y a-t-il de nombres de trois chiffres distincts ? {#premier-chiffre}
$9\times 9\times 8=648$ : $9$ choix pour le premier chiffre (pas $0$), puis $9$ pour le deuxième ($0$ redevient possible), puis $8$. Le réflexe $10\times 9\times 8=720$ compte aussi les écritures commençant par $0$.

## À quelle condition peut-on appliquer le principe multiplicatif à des choix successifs ? {#principe-multiplicatif}
Le **nombre** de choix possibles à chaque étape ne doit pas dépendre des choix faits aux étapes précédentes (les choix eux-mêmes peuvent en dépendre), et deux suites de choix différentes doivent donner deux objets différents.
