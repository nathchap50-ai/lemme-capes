---
id: interpolation-lagrange-calcul-1
type: calcul
titre: "Polynôme passant par trois points"
notions: [interpolation-lagrange]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: 'P = 2X^2 - 3X + 2'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine l'unique polynôme $P \in \mathbb{R}_2[X]$ tel que $P(1) = 1$, $P(2) = 4$ et $P(3) = 11$, à l'aide des polynômes de Lagrange.

## Indices
1. $L_1 = \frac{(X - 2)(X - 3)}{(1 - 2)(1 - 3)}$, et de même pour $L_2$ et $L_3$.
2. $P = L_1 + 4L_2 + 11L_3$.
3. Développe et vérifie les trois valeurs.

## Étape clé
Calculer correctement les dénominateurs $x_i - x_j$, avec leur signe.

## Corrigé
$$
L_1 = \frac{(X - 2)(X - 3)}{2}, \quad L_2 = \frac{(X - 1)(X - 3)}{-1}, \quad L_3 = \frac{(X - 1)(X - 2)}{2}.
$$
$P = L_1 + 4L_2 + 11L_3 = \frac12(X^2 - 5X + 6) - 4(X^2 - 4X + 3) + \frac{11}{2}(X^2 - 3X + 2)$.

Coefficient de $X^2$ : $\frac12 - 4 + \frac{11}{2} = 2$. De $X$ : $-\frac52 + 16 - \frac{33}{2} = -3$. Constant : $3 - 12 + 11 = 2$.

$P = 2X^2 - 3X + 2$. Contrôle : $P(1) = 1$, $P(2) = 8 - 6 + 2 = 4$, $P(3) = 18 - 9 + 2 = 11$.
