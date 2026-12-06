---
id: decomposition-elements-simples-calcul-1
type: calcul
titre: "Deux pôles simples"
notions: [decomposition-elements-simples]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{-3}{X - 1} + \frac{5}{X - 2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Décompose en éléments simples $F = \dfrac{2X + 1}{X^2 - 3X + 2}$.

## Indices
1. Factorise le dénominateur.
2. Y a-t-il une partie entière ?
3. Coefficient du pôle simple $a$ : $\frac{A(a)}{Q(a)}$.

## Étape clé
Multiplier par $X - a$ et évaluer en $a$.

## Corrigé
$X^2 - 3X + 2 = (X - 1)(X - 2)$ et $\deg(2X + 1) < 2$ : pas de partie entière. On cherche $F = \frac{\alpha}{X - 1} + \frac{\beta}{X - 2}$.
- $\alpha = \left.\frac{2X + 1}{X - 2}\right|_{X = 1} = \frac{3}{-1} = -3$ ;
- $\beta = \left.\frac{2X + 1}{X - 1}\right|_{X = 2} = \frac{5}{1} = 5$.

$F = \dfrac{-3}{X - 1} + \dfrac{5}{X - 2}$. Contrôle : $-3(X - 2) + 5(X - 1) = 2X + 1$.
