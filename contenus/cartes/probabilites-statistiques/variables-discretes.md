---
notions: [variables-discretes]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'une variable aléatoire discrète ? {#definition}
Une variable $X$ dont l'ensemble des valeurs $X(\Omega)$ est fini ou dénombrable, avec $(X=x)$ événement pour tout $x$. Sa loi est la famille des $P(X=x)$, positifs de somme $1$.

## Quand $X$ admet-elle une espérance ? {#esperance}
Si la série $\sum x_nP(X=x_n)$ converge **absolument** ; on pose alors $E(X)=\sum_nx_nP(X=x_n)$. L'absolue convergence rend la somme indépendante de l'ordre d'énumération.

## Une variable discrète sans espérance {#sans-esperance}
$P(X=n)=\frac{1}{n(n+1)}$ pour $n\geq 1$ : c'est une loi (somme télescopique égale à $1$), mais $\sum n\cdot\frac{1}{n(n+1)}=\sum\frac{1}{n+1}$ diverge.

## Lien entre moment d'ordre 2 et espérance {#moment-2}
Si $E(X^2)$ est finie, $X$ admet une espérance (car $|x|\leq\frac{1+x^2}{2}$) et une variance, $V(X)=E(X^2)-E(X)^2$.

## Espérance d'une variable à valeurs dans $\mathbb{N}$ par les queues {#queues}
$E(X)=\sum_{k=1}^{+\infty}P(X\geq k)$, égalité dans $[0,+\infty]$.
