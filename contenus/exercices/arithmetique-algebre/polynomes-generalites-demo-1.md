---
id: polynomes-generalites-demo-1
type: demonstration
titre: "Un argument de parité du degré"
notions: [polynomes-generalites]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les couples $(P, Q) \in \mathbb{R}[X]^2$ tels que $P^2 = XQ^2$.

## Indices
1. Le couple $(0, 0)$ convient.
2. Si $Q \neq 0$, compare la parité des degrés des deux membres.
3. Et si $Q = 0$ ?

## Étape clé
$\deg(P^2) = 2\deg P$ est pair, alors que $\deg(XQ^2) = 1 + 2\deg Q$ est impair si $Q \neq 0$.

## Corrigé
Si $Q \neq 0$, alors $XQ^2 \neq 0$ et $\deg(XQ^2) = 1 + 2\deg Q$ est impair. Le membre de gauche, égal, est non nul, donc $P \neq 0$ et $\deg(P^2) = 2\deg P$ est pair : contradiction.

Donc $Q = 0$, puis $P^2 = 0$ et $P = 0$ (intégrité de $\mathbb{R}[X]$).

L'unique couple solution est $(0, 0)$. En particulier, il n'existe pas de polynôme $P$ tel que $P^2 = X$.
