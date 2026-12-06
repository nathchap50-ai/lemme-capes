---
id: graphes-et-matrices-calcul-1
type: calcul
titre: "Compter des chaînes de longueur 3"
notions: [graphes-et-matrices]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [chemins-sans-repetition]
reponse: '4'
origine: lemme
relecture: a-relire
---

## Énoncé
Un graphe non orienté a quatre sommets $A$, $B$, $C$, $D$ et quatre arêtes : $AB$, $AC$, $BC$, $CD$.
1. Écris sa matrice d'adjacence $M$ (sommets dans l'ordre $A,B,C,D$) et calcule $M^2$.
2. Combien y a-t-il de chaînes de longueur $3$ de $A$ à $C$ ? Énumère-les.

## Indices
1. Vérifie que la diagonale de $M^2$ donne les degrés.
2. $(M^3)_{AC}$ est le produit de la ligne $A$ de $M^2$ par la colonne $C$ de $M$.

## Étape clé
Ne calculer que le coefficient utile : $(M^3)_{AC}=\sum_l(M^2)_{Al}m_{lC}$.

## Corrigé
**1.**
$$
M=\begin{pmatrix}0&1&1&0\\1&0&1&0\\1&1&0&1\\0&0&1&0\end{pmatrix},\qquad M^2=\begin{pmatrix}2&1&1&1\\1&2&1&1\\1&1&3&0\\1&1&0&1\end{pmatrix}.
$$
La diagonale $(2,2,3,1)$ est la liste des degrés.

**2.** La ligne $A$ de $M^2$ est $(2,1,1,1)$, la colonne $C$ de $M$ est $(1,1,0,1)$ :
$$
(M^3)_{AC}=2\cdot 1+1\cdot 1+1\cdot 0+1\cdot 1=4.
$$
Les quatre chaînes : $A\!-\!B\!-\!A\!-\!C$, $A\!-\!C\!-\!A\!-\!C$, $A\!-\!C\!-\!B\!-\!C$, $A\!-\!C\!-\!D\!-\!C$.

## Erreurs fréquentes
- Ne compter que les chaînes sans sommet répété : il n'y en a aucune de longueur $3$ de $A$ à $C$, alors que le coefficient vaut $4$.
- Multiplier la ligne $A$ de $M^2$ par la ligne $C$ de $M$ au lieu de sa colonne (ici le résultat est le même car $M$ est symétrique, mais pas pour un graphe orienté).
