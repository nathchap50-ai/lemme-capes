---
notions: [inegalites-convexite]
origine: lemme
relecture: a-relire
---

## Une fonction convexe est-elle au-dessus ou au-dessous de ses cordes ? de ses tangentes ? {#positions}
Sous ses cordes (entre les deux points), au-dessus de ses tangentes. Pour une fonction concave, c'est l'inverse.

## Énonce l'inégalité de Jensen discrète {#jensen}
Si $f$ est convexe sur un intervalle $I$, $x_1, \dots, x_n \in I$ et $\lambda_1, \dots, \lambda_n \geq 0$ avec $\sum \lambda_i = 1$, alors $f\left(\sum \lambda_i x_i\right) \leq \sum \lambda_i f(x_i)$.

## Comment démontrer $f(x) \geq f(a) + f'(a)(x-a)$ pour $f$ convexe dérivable ? {#tangente}
Poser $g(x) = f(x) - f(a) - f'(a)(x-a)$ : $g' = f' - f'(a)$ est du signe de $x - a$ car $f'$ est croissante, donc $g$ a un minimum en $a$, où elle vaut $0$.

## Inégalités à connaître pour $\exp$ et $\ln$ {#exp-ln}
$e^x \geq 1 + x$ sur $\mathbb{R}$ ; $\ln x \leq x - 1$ sur $]0, +\infty[$ ; $\frac{x}{1+x} \leq \ln(1+x) \leq x$ pour $x > -1$. Égalité seulement en $0$ (en $1$ pour $\ln x \leq x-1$).

## Inégalité de Jordan {#jordan}
Pour $x \in \left[0, \frac{\pi}{2}\right]$, $\frac{2}{\pi} x \leq \sin x \leq x$ : $\sin$ est concave sur $[0,\pi]$, au-dessus de sa corde et au-dessous de sa tangente en $0$.

## Inégalité arithmético-géométrique et sa preuve {#iag}
Pour $x_1, \dots, x_n > 0$ : $\sqrt[n]{x_1 \cdots x_n} \leq \frac{x_1 + \dots + x_n}{n}$. Jensen pour $\ln$, concave, avec les poids $\frac1n$.

## Contre-exemple : la courbe de $x \mapsto x^3$ peut passer sous sa tangente en $1$ {#cube}
$x^3 - (3x - 2) = (x-1)^2(x+2) < 0$ pour $x < -2$ : la convexité n'a lieu que sur $[0, +\infty[$.

## Pourquoi faut-il des poids positifs dans Jensen ? {#poids}
Avec $f(x) = x^2$, poids $2$ et $-1$ en $x_1 = 1$, $x_2 = 0$ : $f(2) = 4 > 2f(1) - f(0) = 2$.
