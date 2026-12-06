---
notions: [series-numeriques]
origine: lemme
relecture: a-relire
---

## Que signifie « la série $\sum u_n$ converge » ? {#definition}
La suite des sommes partielles $S_n=\sum_{k=0}^{n}u_k$ converge. Sa limite est la somme $\sum_{n=0}^{+\infty}u_n$.

## Énonce la condition nécessaire de convergence d'une série. {#condition-necessaire}
Si $\sum u_n$ converge, alors $u_n\to0$. Preuve : $u_n=S_n-S_{n-1}\to S-S=0$.

## $u_n\to0$ suffit-il pour que $\sum u_n$ converge ? Donne un contre-exemple. {#reciproque}
Non. $\sum\frac1n$ diverge ($H_{2n}-H_n\geq\frac12$), ou $\sum\ln\left(1+\frac1n\right)$, dont les sommes partielles valent $\ln(n+1)$.

## Quand dit-on qu'une série diverge grossièrement ? {#divergence-grossiere}
Quand son terme général ne tend pas vers $0$. Exemple : $\sum(-1)^n$.

## Une série divergente a-t-elle forcément des sommes partielles qui tendent vers $+\infty$ ? {#divergente-infini}
Non : les sommes partielles de $\sum(-1)^n$ valent $1,0,1,0,\dots$ C'est vrai pour une série à termes positifs, car $(S_n)$ est alors croissante.

## Lien entre la suite $(a_n)$ et la série $\sum(a_{n+1}-a_n)$ ? {#telescopage}
Elles sont de même nature, car $\sum_{k=0}^{n}(a_{k+1}-a_k)=a_{n+1}-a_0$. En cas de convergence, la somme vaut $\lim a_n-a_0$.

## $\sum u_n$ converge, $\sum v_n$ diverge. Nature de $\sum(u_n+v_n)$ ? Et si les deux divergent ? {#somme-de-series}
Dans le premier cas, $\sum(u_n+v_n)$ diverge. Si les deux divergent, on ne peut rien dire : $\sum 1$ et $\sum(-1)$ divergent, $\sum 0$ converge.

## Qu'est-ce que le reste d'ordre $n$ d'une série convergente ? {#reste}
$R_n=\sum_{k=n+1}^{+\infty}u_k=S-S_n$. Il n'est défini que si la série converge, et $R_n\to0$.
