---
notions: [relations-ordre]
origine: lemme
relecture: a-relire
---

## Les trois propriétés d'une relation d'ordre {#definition}
Réflexive, **antisymétrique** ($x \preccurlyeq y$ et $y \preccurlyeq x \Rightarrow x = y$), transitive.

## Ordre total, ordre partiel : exemples {#total-partiel}
$\leq$ sur $\mathbb{R}$ est total. L'inclusion sur $\mathcal{P}(E)$ (dès que $E$ a deux éléments) et la divisibilité sur $\mathbb{N}^*$ sont partielles : $\{1\}$ et $\{2\}$, ou $2$ et $3$, ne sont pas comparables.

## Plus grand élément et borne supérieure {#max-sup}
Le plus grand élément est un majorant qui appartient à $A$ ; la borne supérieure est le plus petit des majorants. $[0, 1[$ a pour borne supérieure $1$ et pas de plus grand élément.

## Antisymétrique et « non symétrique » {#antisymetrie}
Ce n'est pas la même chose : l'égalité est à la fois symétrique et antisymétrique ; sur $\{1, 2, 3\}$, la relation $\{(1, 2), (2, 1), (1, 3)\}$ n'est ni l'une ni l'autre.

## La divisibilité sur $\mathbb{Z}^*$ est-elle une relation d'ordre ? {#divisibilite}
Non : elle n'est pas antisymétrique, car $2 \mid -2$ et $-2 \mid 2$ avec $2 \neq -2$. Sur $\mathbb{N}^*$, c'est un ordre partiel.

## Nier « $x \preccurlyeq y$ » dans un ordre partiel {#negation}
C'est seulement « $x \preccurlyeq y$ est faux ». On ne peut pas en déduire $y \preccurlyeq x$ : les deux éléments peuvent n'être comparables dans aucun sens.
