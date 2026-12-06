---
notions: [methode-de-newton]
origine: lemme
relecture: a-relire
---

## La relation de récurrence de Newton {#formule}
$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ : abscisse du point où la tangente en $x_n$ coupe l'axe des abscisses.

## Quand la suite est-elle bien définie ? {#definition}
Si, à chaque étape, $f'(x_n) \neq 0$ et $x_{n+1}$ reste dans l'intervalle où $f$ est définie et dérivable.

## Le cas convexe {#convexe}
$f$ de classe $C^1$, convexe, $f' > 0$ sur $[a, b]$, $f(a) < 0 < f(b)$ : pour $x_0 \in [c, b]$, la suite est décroissante, minorée par le zéro $c$, et converge vers $c$.

## La méthode de Héron {#heron}
Newton pour $f(x) = x^2 - A$ : $x_{n+1} = \frac{1}{2}\left(x_n + \frac{A}{x_n}\right)$. Pour $A = 2$, $x_0 = 2$ : $1{,}5$ ; $1{,}416\,67$ ; $1{,}414\,216$.

## Vitesse de convergence {#vitesse}
Quadratique : $|x_{n+1} - c| \leq \frac{M}{2m} |x_n - c|^2$ avec $m = \min |f'|$, $M = \max |f''|$. Le nombre de décimales exactes double à peu près à chaque étape.

## Une suite de Newton qui cycle {#cycle}
$f(x) = x^3 - 2x + 2$, $x_0 = 0$ : $x_1 = 1$, $x_2 = 0$, … La suite alterne sans converger.
