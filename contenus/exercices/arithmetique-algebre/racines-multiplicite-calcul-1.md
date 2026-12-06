---
id: racines-multiplicite-calcul-1
type: calcul
titre: "Imposer une racine double"
notions: [racines-multiplicite]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [derivee-nulle-multiplicite-exacte]
reponse: 'a = -2,\ b = 1'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les réels $a$ et $b$ tels que $1$ soit racine au moins double de $P = X^4 + aX^2 + b$. Précise alors la multiplicité exacte de $1$ et factorise $P$.

## Indices
1. Multiplicité au moins $2$ : $P(1) = P'(1) = 0$.
2. Pour la multiplicité exacte, calcule $P''(1)$.

## Étape clé
Traduire « au moins double » par deux équations, puis vérifier la dérivée seconde pour la multiplicité exacte.

## Corrigé
$P' = 4X^3 + 2aX$. Les conditions $P(1) = 1 + a + b = 0$ et $P'(1) = 4 + 2a = 0$ donnent $a = -2$ et $b = 1$.

Alors $P = X^4 - 2X^2 + 1 = (X^2 - 1)^2 = (X - 1)^2(X + 1)^2$. On a $P'' = 12X^2 - 4$ et $P''(1) = 8 \neq 0$ : $1$ est racine exactement double (et $-1$ aussi).
