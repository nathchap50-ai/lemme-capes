---
id: interpolation-lagrange-vf-1
type: vrai-faux
titre: "Unicité sans contrainte de degré"
notions: [interpolation-lagrange]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [interpolation-unicite-sans-degre]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : il existe un unique polynôme $P \in \mathbb{R}[X]$ tel que $P(0) = 1$, $P(1) = 2$ et $P(2) = 3$.

## Indices
1. $X + 1$ convient-il ?
2. Ajoute à $X + 1$ un polynôme qui s'annule en $0$, $1$ et $2$.

## Étape clé
L'unicité du théorème de Lagrange vaut dans $\mathbb{R}_2[X]$, pas dans $\mathbb{R}[X]$.

## Corrigé
**Faux.** $P_0 = X + 1$ convient, et $P_1 = X + 1 + X(X - 1)(X - 2)$ aussi, puisque le terme ajouté s'annule en $0$, $1$ et $2$. Les solutions sont exactement les $X + 1 + Q \cdot X(X - 1)(X - 2)$, $Q \in \mathbb{R}[X]$.

Il y a unicité parmi les polynômes de degré au plus $2$ : c'est alors $X + 1$ (de degré $1$, ce qui est permis).
