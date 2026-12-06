---
notions: [comparaison-serie-integrale]
origine: lemme
relecture: a-relire
---

## Hypothèses de la comparaison série-intégrale ? {#hypotheses}
$f:[n_0,+\infty[\,\to\mathbb{R}$ continue, positive et **décroissante**.

## Encadrement de $f(k)$ par des intégrales, pour $f$ décroissante ? {#encadrement-local}
Pour $k\geq n_0+1$ : $\int_k^{k+1}f\leq f(k)\leq\int_{k-1}^kf$.

## Conclusion du théorème de comparaison série-intégrale ? {#meme-nature}
$\sum f(n)$ converge si et seulement si $x\mapsto\int_{n_0}^xf$ a une limite finie en $+\infty$. Même nature, pas même valeur.

## Encadrement de $H_n=\sum_{k=1}^n\frac1k$ et conséquence ? {#harmonique}
$\ln(n+1)\leq H_n\leq1+\ln n$, donc $H_n\sim\ln n$.

## Qu'est-ce que la constante d'Euler ? {#euler}
$\gamma=\lim_{n\to+\infty}(H_n-\ln n)\approx0{,}577$ ; la suite $H_n-\ln n$ est décroissante et positive.

## Équivalent du reste $\sum_{k=n+1}^{+\infty}\frac{1}{k^2}$ ? {#reste-riemann}
$\frac1n$, grâce à $\frac1{n+1}\leq\sum_{k=n+1}^{+\infty}\frac1{k^2}\leq\frac1n$.

## Contre-exemple sans la décroissance ? {#sans-decroissance}
$f(x)=\sin^2(\pi x)$ : $\sum f(n)=\sum0$ converge, mais $\int_1^xf\to+\infty$.

## Nature de $\sum_{n\geq2}\frac1{n\ln n}$ ? {#bertrand}
Divergente : $\int_2^x\frac{dt}{t\ln t}=\ln(\ln x)-\ln(\ln2)\to+\infty$, et $t\mapsto\frac1{t\ln t}$ est positive décroissante sur $[2,+\infty[$.
