---
id: relations-ordre-demo-1
type: demonstration
titre: "Unicité du plus grand élément"
notions: [relations-ordre]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: [sup-egal-max]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(E, \preccurlyeq)$ un ensemble ordonné et $A$ une partie de $E$.

1. Démontre que $A$ a au plus un plus grand élément.
2. Démontre que si $A$ a un plus grand élément $M$, alors $A$ a une borne supérieure et $\sup A = M$.

## Indices
1. Suppose que $M$ et $M'$ sont deux plus grands éléments et compare-les.
2. Quelle propriété de la relation d'ordre permet de conclure $M = M'$ ?
3. Pour la seconde question, montre que $M$ est un majorant et qu'il est plus petit que tout majorant.

## Étape clé
Utiliser l'antisymétrie, puis le fait que $M$ appartient à $A$.

## Corrigé
1. Soient $M$ et $M'$ deux plus grands éléments de $A$. Comme $M' \in A$ et $M$ majore $A$, $M' \preccurlyeq M$. De même, $M \preccurlyeq M'$. Par antisymétrie, $M = M'$.
2. $M$ est un majorant de $A$ par définition. Soit $M''$ un majorant quelconque de $A$ : comme $M \in A$, $M \preccurlyeq M''$. Donc $M$ est le plus petit élément de l'ensemble des majorants de $A$ (il est unique par la question 1, appliquée à l'ordre inverse) : $\sup A = M$.

La réciproque est fausse : $[0, 1[$ a une borne supérieure dans $\mathbb{R}$, mais pas de plus grand élément.

## Erreurs fréquentes
- Utiliser la totalité de l'ordre : la preuve fonctionne aussi pour un ordre partiel.
- Oublier que l'unicité repose sur l'antisymétrie : pour la divisibilité sur $\mathbb{Z}^*$, $\{2, -2\}$ a deux « plus grands éléments ».
