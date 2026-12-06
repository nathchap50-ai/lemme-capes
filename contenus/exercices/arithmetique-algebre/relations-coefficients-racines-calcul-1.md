---
id: relations-coefficients-racines-calcul-1
type: calcul
titre: "Somme des cubes des racines"
notions: [relations-coefficients-racines]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '18'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $x_1, x_2$ les racines de $X^2 - 3X + 1$. Calcule $x_1^3 + x_2^3$ sans calculer les racines.

## Indices
1. $s = x_1 + x_2$ et $p = x_1 x_2$.
2. Développe $(x_1 + x_2)^3$.

## Étape clé
$x_1^3 + x_2^3 = s^3 - 3ps$.

## Corrigé
$s = 3$ et $p = 1$. Comme $s^3 = x_1^3 + x_2^3 + 3x_1x_2(x_1 + x_2)$,
$$
x_1^3 + x_2^3 = s^3 - 3ps = 27 - 9 = 18.
$$
Contrôle : $x_{1,2} = \frac{3 \pm \sqrt5}{2}$, et $\left(\frac{3 + \sqrt5}{2}\right)^3 + \left(\frac{3 - \sqrt5}{2}\right)^3 = \frac{2(27 + 3 \times 3 \times 5)}{8} = \frac{144}{8} = 18$.
