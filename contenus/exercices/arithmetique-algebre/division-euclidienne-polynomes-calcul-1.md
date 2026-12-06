---
id: division-euclidienne-polynomes-calcul-1
type: calcul
titre: "Une division posée"
notions: [division-euclidienne-polynomes]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'Q = X^2 + X - 2,\ R = 5'
origine: lemme
relecture: a-relire
---

## Énoncé
Effectue la division euclidienne de $A = X^4 + 2X^3 - X + 3$ par $B = X^2 + X + 1$.

## Indices
1. Écris $A$ avec tous ses degrés : $X^4 + 2X^3 + 0X^2 - X + 3$.
2. Premier terme du quotient : $X^4 / X^2 = X^2$.
3. Continue tant que le reste partiel est de degré $\geq 2$.

## Étape clé
Ne pas oublier le terme $0X^2$ pour aligner les degrés.

## Corrigé
- $A - X^2 B = X^4 + 2X^3 - X + 3 - (X^4 + X^3 + X^2) = X^3 - X^2 - X + 3$.
- On retire $X \cdot B = X^3 + X^2 + X$ : il reste $-2X^2 - 2X + 3$.
- On retire $-2B = -2X^2 - 2X - 2$ : il reste $5$.

Donc $Q = X^2 + X - 2$ et $R = 5$, avec $\deg R = 0 < 2$.

Contrôle : $(X^2 + X + 1)(X^2 + X - 2) = X^4 + 2X^3 - X - 2$, et $+5$ redonne $A$.
