---
notions: [entiers-naturels]
origine: lemme
relecture: a-relire
---

## Les axiomes de Peano {#peano}
Un élément $0$, une application successeur $s : \mathbb{N} \to \mathbb{N}$ injective, $0$ n'est le successeur d'aucun élément, et toute partie contenant $0$ et stable par $s$ est $\mathbb{N}$ (axiome de récurrence).

## Énoncer la propriété de bon ordre de $\mathbb{N}$ {#bon-ordre}
Toute partie **non vide** de $\mathbb{N}$ admet un plus petit élément.

## Partie non vide et majorée de $\mathbb{N}$ {#majoree}
Elle admet un plus grand élément. C'est ce qui donne le quotient de la division euclidienne : le plus grand $q$ tel que $qb \leq a$.

## Principe de descente infinie {#descente}
Il n'existe pas de suite strictement décroissante d'entiers naturels. Toute suite décroissante d'entiers naturels est stationnaire.

## Le bon ordre vaut-il dans $\mathbb{Z}$, dans $\mathbb{Q}_+$, dans $\mathbb{R}_+$ ? {#hors-n}
Non : $\mathbb{Z}$ n'a pas de plus petit élément ; $\left\{\frac{1}{n} \mid n \in \mathbb{N}^*\right\} \subset \mathbb{Q}_+$ non plus. Il vaut pour toute partie non vide **minorée** de $\mathbb{Z}$.

## Tout entier $n \geq 2$ a un diviseur premier : preuve {#diviseur-premier}
Le plus petit diviseur $p \geq 2$ de $n$ existe (bon ordre, $n$ en est un). Si $p = ab$ avec $2 \leq a < p$, alors $a$ divise $n$, contredisant la minimalité. Donc $p$ est premier.
