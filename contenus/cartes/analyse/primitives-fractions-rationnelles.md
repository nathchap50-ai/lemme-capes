---
notions: [primitives-fractions-rationnelles]
origine: lemme
relecture: a-relire
---

## Les trois étapes pour primitiver une fraction rationnelle $\frac{P}{Q}$ {#methode}
1. Division euclidienne si $\deg P \geq \deg Q$ (partie entière polynomiale).
2. Décomposition en éléments simples dans $\mathbb{R}(X)$ de la partie restante.
3. Primitive de chaque élément simple, sur un intervalle qui ne contient aucun pôle.

## Une primitive de $\frac{1}{(x-\alpha)^k}$ {#poles-reels}
Pour $k = 1$ : $\ln\lvert x - \alpha\rvert$. Pour $k \geq 2$ : $-\dfrac{1}{(k-1)(x-\alpha)^{k-1}}$. Sur $]-\infty,\alpha[$ ou sur $]\alpha,+\infty[$.

## Une primitive de $\frac{1}{(x-u)^2+\beta^2}$, avec $\beta > 0$ {#arctan}
$\dfrac{1}{\beta}\arctan\dfrac{x-u}{\beta}$, sur $\mathbb{R}$. Ne pas oublier le facteur $\frac1\beta$ : une primitive de $\frac{1}{x^2+4}$ est $\frac12\arctan\frac x2$.

## Comment traiter $\frac{bx+c}{x^2+px+q}$ quand $p^2-4q<0$ ? {#numerateur-degre-1}
On fait apparaître la dérivée du dénominateur : $bx+c = \frac b2(2x+p) + \left(c - \frac{bp}{2}\right)$. Le premier morceau donne $\frac b2\ln(x^2+px+q)$, le second un $\arctan$ après mise sous forme canonique.

## Forme de la décomposition associée au facteur $(x-\alpha)^3$ du dénominateur {#forme-multiplicite}
Trois termes : $\dfrac{a_1}{x-\alpha} + \dfrac{a_2}{(x-\alpha)^2} + \dfrac{a_3}{(x-\alpha)^3}$. Oublier les puissances intermédiaires rend la décomposition impossible en général.

## Relation de récurrence pour $J_n(t)=\int_0^t \frac{\mathrm{d}s}{(1+s^2)^n}$ {#recurrence}
Par intégration par parties, pour $n \geq 1$ : $J_{n+1}(t) = \dfrac{t}{2n(1+t^2)^n} + \dfrac{2n-1}{2n}J_n(t)$, avec $J_1(t) = \arctan t$.

## Pourquoi exiger un intervalle sans pôle ? Un contre-exemple {#sans-pole}
La formule $\int_a^b f = G(b) - G(a)$ demande $f$ continue sur $[a,b]$. Formellement, $\int_{-1}^1 \frac{\mathrm{d}x}{x^2}$ « vaudrait » $\left[-\frac1x\right]_{-1}^1 = -2 < 0$, absurde pour une fonction positive.

## Fraction rationnelle en $\cos x$ et $\sin x$ : quel changement de variable ? {#tan-moitie}
$t = \tan\frac x2$ sur un intervalle inclus dans $]-\pi,\pi[$ : $\cos x = \frac{1-t^2}{1+t^2}$, $\sin x = \frac{2t}{1+t^2}$, $\mathrm{d}x = \frac{2\,\mathrm{d}t}{1+t^2}$.
