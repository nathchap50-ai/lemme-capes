---
notions: [fonction-exponentielle]
origine: lemme
relecture: a-relire
---

## Définition de $\exp$ au lycée {#definition}
L'unique fonction $f$ dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$ (existence admise, unicité démontrée).

## Comment montrer qu'une solution de $f' = f$, $f(0) = 1$ ne s'annule pas ? {#non-annulation}
$\varphi(x) = f(x)f(-x)$ a une dérivée nulle sur $\mathbb{R}$, donc $\varphi = \varphi(0) = 1$.

## Comment démontrer l'unicité ? {#unicite}
Si $g$ est une autre solution, $\left(\frac{g}{f}\right)' = \frac{g'f - gf'}{f^2} = 0$ sur $\mathbb{R}$, donc $\frac{g}{f}$ est constante, égale à $1$.

## Comment obtenir $\exp(x+a) = \exp(x)\exp(a)$ ? {#relation}
$x \mapsto \frac{\exp(x+a)}{\exp(a)}$ vérifie $h' = h$ et $h(0) = 1$ : par unicité, c'est $\exp$.

## Trois autres définitions de $\exp$ {#autres-definitions}
Somme de $\sum \frac{x^n}{n!}$ ; réciproque de $\ln$ défini comme primitive de $\frac1x$ nulle en $1$ ; limite de $\left(1 + \frac{x}{n}\right)^n$. Toutes vérifient $f' = f$, $f(0) = 1$, donc coïncident par unicité.

## Solutions de $f' = af$ sur $\mathbb{R}$ {#y-prime-ay}
Les fonctions $x \mapsto k e^{ax}$, $k \in \mathbb{R}$ : $g(x) = f(x)e^{-ax}$ a une dérivée nulle.

## Pourquoi a-t-on le droit d'écrire $e^x$ ? {#notation}
$\exp(n) = e^n$ pour $n \in \mathbb{Z}$ et $\exp\left(\frac pq\right) = \sqrt[q]{e^p}$ : on pose $e^x = \exp(x)$ pour tout réel $x$, ce qui prolonge les puissances rationnelles.

## $\lim_{x \to 0} \frac{e^x - 1}{x}$ {#taux}
$1$ : c'est le nombre dérivé de $\exp$ en $0$.
