---
notions: [variables-a-densite]
origine: lemme
relecture: a-relire
---

## Définition d'une densité de probabilité {#densite}
Une fonction $f$ positive, continue sauf en un nombre fini de points, telle que $\int_{-\infty}^{+\infty}f(t)\,\mathrm{d}t$ converge et vaut $1$.

## Que signifie « $X$ a pour densité $f$ » ? {#a-densite}
Pour tous $a\leq b$, $P(a\leq X\leq b)=\int_a^bf(t)\,\mathrm{d}t$. Alors $F_X(x)=\int_{-\infty}^xf(t)\,\mathrm{d}t$.

## Que vaut $P(X=a)$ pour une variable à densité ? {#ponctuel}
$0$ pour tout $a$. Donc inégalités larges et strictes donnent les mêmes probabilités. Un événement de probabilité nulle n'est pas pour autant impossible.

## Une densité peut-elle dépasser $1$ ? {#superieur-1}
Oui : $2\cdot\mathbf{1}_{[0,1/2]}$ est la densité de $\mathcal{U}([0,\frac12])$. Une densité n'est pas une probabilité ; ce sont ses intégrales qui en sont.

## Lien entre fonction de répartition et densité {#derivee}
$F_X$ est continue sur $\mathbb{R}$, et dérivable en tout point où $f$ est continue, avec $F_X'(x)=f(x)$.

## Quand $X$ admet-elle une espérance ? {#esperance}
Si $\int_{-\infty}^{+\infty}|t|f(t)\,\mathrm{d}t$ converge ; alors $E(X)=\int tf(t)\,\mathrm{d}t$. La loi de Cauchy, de densité $\frac{1}{\pi(1+t^2)}$, n'en a pas.
