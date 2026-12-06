---
notions: [regularite-limite-uniforme]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de continuité d'une limite uniforme {#continuite}
Si les $f_n$ sont continues sur l'intervalle $I$ et si $(f_n)$ converge uniformément vers $f$ sur $I$ (ou sur tout segment de $I$), alors $f$ est continue sur $I$.

## Contre-exemple quand la convergence n'est que simple (continuité) {#ce-continuite}
$f_n(x) = x^n$ sur $[0,1]$ : fonctions continues, limite égale à $0$ sur $[0,1[$ et à $1$ en $1$, donc discontinue.

## Énonce le théorème d'intégration d'une limite uniforme {#integration}
Si $a < b$, si les $f_n$ sont continues sur $[a,b]$ et si $(f_n)$ converge uniformément vers $f$ sur $[a,b]$, alors $\int_a^b f_n \to \int_a^b f$.

## L'inégalité qui démontre le théorème d'intégration {#inegalite}
$\left|\int_a^b f_n - \int_a^b f\right| \leq (b - a)\,\|f_n - f\|_{\infty,[a,b]}$.

## Contre-exemple quand la convergence n'est que simple (intégrale) {#ce-integrale}
$f_n(x) = n^2 x (1-x)^n$ sur $[0,1]$ : limite simple nulle, mais $\int_0^1 f_n = \dfrac{n^2}{(n+1)(n+2)} \to 1$.

## Pourquoi faut-il un segment dans le théorème d'intégration ? {#segment}
Sur $[0,+\infty[$, $\frac1n e^{-x/n}$ tend uniformément vers $0$ (sup $= \frac1n$) mais son intégrale vaut $1$ pour tout $n$.

## La continuité de la limite entraîne-t-elle la convergence uniforme ? {#reciproque}
Non : $nx\,e^{-nx}$ tend simplement vers $0$ (continue) sur $[0,+\infty[$, avec $\sup = e^{-1}$ pour tout $n$.

## Le moyen le plus rapide de montrer que $(x^n)$ ne converge pas uniformément sur $[0,1]$ {#contraposee}
Les $x \mapsto x^n$ sont continues et la limite simple ne l'est pas ; une convergence uniforme donnerait une limite continue.
