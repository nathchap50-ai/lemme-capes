---
notions: [series-reference]
origine: lemme
relecture: a-relire
---

## Pour $q\in\mathbb{C}$, à quelle condition $\sum q^n$ converge-t-elle, et quelle est sa somme ? {#geometrique}
Si et seulement si $|q|<1$. Alors $\sum_{n=0}^{+\infty}q^n=\frac{1}{1-q}$.

## Que vaut $\sum_{n=n_0}^{+\infty}q^n$ pour $|q|<1$ ? {#geometrique-indice}
$\frac{q^{n_0}}{1-q}$ : « premier terme sur $1-q$ ». Par exemple $\sum_{n=1}^{+\infty}\frac1{2^n}=1$.

## Pourquoi $\sum q^n$ diverge-t-elle si $|q|\geq1$ ? {#geometrique-divergence}
Car $|q^n|=|q|^n\geq1$ : le terme général ne tend pas vers $0$ (divergence grossière).

## Énonce le critère de convergence des séries de Riemann. {#riemann}
Pour $\alpha\in\mathbb{R}$, $\sum_{n\geq1}\frac1{n^\alpha}$ converge si et seulement si $\alpha>1$.

## Idée de preuve de la convergence de $\sum\frac{1}{n^\alpha}$ pour $\alpha>1$, sans intégrale ? {#riemann-preuve}
Accroissements finis sur $[n-1,n]$ : $\frac1{n^\alpha}\leq\frac1{\alpha-1}\left(\frac1{(n-1)^{\alpha-1}}-\frac1{n^{\alpha-1}}\right)$. Les sommes partielles, croissantes, sont majorées par $\frac{\alpha}{\alpha-1}$.

## $\sum_{n\geq1}\frac{1}{n^{1+1/n}}$ converge-t-elle ? {#exposant-variable}
Non : $n^{1/n}\leq2$, donc le terme est minoré par $\frac{1}{2n}$ et les sommes partielles par $\frac12H_N\to+\infty$. Le critère de Riemann exige un exposant constant.

## Série de Riemann et somme de Riemann : quelle différence ? {#riemann-vs-somme}
Série de Riemann : $\sum\frac1{n^\alpha}$, une série numérique. Somme de Riemann : $\frac{b-a}{n}\sum_{k}f(x_k)$, qui approche $\int_a^bf$.
