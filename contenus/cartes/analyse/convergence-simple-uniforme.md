---
notions: [convergence-simple-uniforme]
origine: lemme
relecture: a-relire
---

## Écris la convergence simple de $(f_n)$ vers $f$ sur $I$ avec des quantificateurs {#def-simple}
$\forall x \in I,\ \forall \varepsilon > 0,\ \exists N,\ \forall n \geq N,\ |f_n(x) - f(x)| \leq \varepsilon$. Le rang $N$ dépend de $\varepsilon$ et de $x$.

## Écris la convergence uniforme de $(f_n)$ vers $f$ sur $I$ avec des quantificateurs {#def-uniforme}
$\forall \varepsilon > 0,\ \exists N,\ \forall n \geq N,\ \forall x \in I,\ |f_n(x) - f(x)| \leq \varepsilon$. Le même $N$ convient pour tous les $x$. De façon équivalente : $\sup_{x \in I} |f_n(x) - f(x)| \to 0$.

## Comment prouver une convergence uniforme ? {#methode-oui}
Calculer d'abord la limite simple $f$, puis majorer $|f_n(x) - f(x)|$ par un $\alpha_n$ **indépendant de $x$** avec $\alpha_n \to 0$ (ou calculer le sup par une étude de fonction).

## Comment prouver qu'une convergence n'est pas uniforme ? {#methode-non}
Trouver une suite $(x_n)$ de $I$ telle que $f_n(x_n) - f(x_n)$ ne tende pas vers $0$.

## $f_n(x) = x^n$ : sur quels ensembles la convergence est-elle uniforme ? {#xn}
Sur $[0,a]$ pour tout $a \in [0,1[$ ($\sup = a^n$). Pas sur $[0,1[$ ($\sup = 1$), ni sur $[0,1]$ : avec $x_n = 1 - \frac1n$, $x_n^n \to e^{-1}$.

## Que vaut $\sup_{x \geq 0} nx\,e^{-nx}$ ? {#bosse}
$e^{-1}$, atteint en $x = \frac1n$. La suite tend simplement vers $0$ sur $[0,+\infty[$, sans convergence uniforme ; elle converge uniformément sur tout $[a,+\infty[$, $a > 0$.

## Uniforme sur tout $[0,a]$ avec $a < 1$ entraîne-t-il uniforme sur $[0,1[$ ? {#reunion}
Non ($x^n$). On passe d'une réunion **finie** d'ensembles à leur réunion, pas d'une réunion infinie.

## Une suite de fonctions $C^\infty$ qui converge uniformément vers $|x|$ sur $\mathbb{R}$ {#valeur-absolue}
$f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$ : $0 \leq f_n(x) - |x| = \dfrac{1/n^2}{\sqrt{x^2 + 1/n^2} + |x|} \leq \dfrac1n$.
