---
notions: [variables-independantes]
origine: lemme
relecture: a-relire
---

## Définition de deux variables aléatoires indépendantes (cas fini) {#definition}
Pour tous $x\in X(\Omega)$ et $y\in Y(\Omega)$, $P\big((X=x)\cap(Y=y)\big)=P(X=x)P(Y=y)$.

## Si $X$ et $Y$ sont indépendantes, que dire de $f(X)$ et $g(Y)$ ? {#fonctions}
Elles sont indépendantes, pour toutes fonctions $f$ et $g$.

## Espérance d'un produit, variance d'une somme {#produit-somme}
Si $X$ et $Y$ sont indépendantes : $E(XY)=E(X)E(Y)$ et $V(X+Y)=V(X)+V(Y)$. Pour la variance d'une somme de $n$ variables, l'indépendance deux à deux suffit.

## Loi de la somme de deux variables indépendantes {#loi-somme}
$P(X+Y=s)=\sum_{x\in X(\Omega)}P(X=x)P(Y=s-x)$.

## Somme de $n$ variables de Bernoulli {#bernoulli}
Si $X_1,\dots,X_n$ sont **mutuellement** indépendantes de loi $\mathcal{B}(p)$, $X_1+\dots+X_n\sim\mathcal{B}(n,p)$.

## $E(XY)=E(X)E(Y)$ entraîne-t-il l'indépendance ? {#reciproque}
Non : $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$ vérifient $E(XY)=0=E(X)E(Y)$, mais $P(X=0,Y=1)=0\neq\frac13\cdot\frac23$.
