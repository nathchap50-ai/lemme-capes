---
notions: [pivot-de-gauss]
origine: lemme
relecture: a-relire
---

## Les trois opérations élémentaires sur les lignes {#operations}
$L_i\leftrightarrow L_j$ ; $L_i\leftarrow\alpha L_i$ avec $\alpha\neq 0$ ; $L_i\leftarrow L_i+\beta L_j$ avec $j\neq i$.

## Pourquoi ces opérations transforment-elles un système en un système équivalent ? {#equivalence}
Chacune revient à multiplier à gauche par une matrice inversible $Q$ ; $AX=B\iff QAX=QB$.

## Pourquoi exiger $\alpha\neq 0$ dans $L_i\leftarrow\alpha L_i$ ? {#alpha}
Avec $\alpha=0$, la ligne est effacée : l'opération n'est pas réversible et le système obtenu peut avoir plus de solutions.

## Calculer l'inverse par Gauss-Jordan {#inverse}
On réduit $(A\mid I_n)$ par opérations sur les lignes ; on obtient $(I_n\mid A^{-1})$ si et seulement si $A$ est inversible.

## Lire le rang sur une forme échelonnée {#rang}
Le rang est le nombre de pivots, c'est-à-dire de lignes non nulles **après** échelonnement.

## Opérations sur les colonnes : quand sont-elles permises ? {#colonnes}
Pour calculer un rang ou un déterminant, oui. Pour résoudre un système, non : elles changent les inconnues.
