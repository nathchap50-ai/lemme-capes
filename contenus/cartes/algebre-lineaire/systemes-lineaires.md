---
notions: [systemes-lineaires]
origine: lemme
relecture: a-relire
---

## Structure de l'ensemble des solutions de $AX=B$ {#structure}
Il est vide, ou de la forme $X_0+\operatorname{Ker}A$, où $X_0$ est une solution particulière.

## Système homogène {#homogene}
Les solutions de $AX=0$ forment le sous-espace $\operatorname{Ker}A$, de dimension $p-\operatorname{rg}A$ ($p$ = nombre d'inconnues).

## Système de Cramer {#cramer}
Si $A\in\mathcal{M}_n(\mathbb{K})$ est inversible, $AX=B$ a une unique solution $X=A^{-1}B$, pour tout $B$.

## Condition de compatibilité {#compatibilite}
$AX=B$ a des solutions si et seulement si $B\in\operatorname{Im}A$, c'est-à-dire $\operatorname{rg}(A\mid B)=\operatorname{rg}A$.

## Plus d'inconnues que d'équations : une infinité de solutions ? {#inconnues}
Oui si le système est homogène (et le corps infini). Non en général : il peut être incompatible.
