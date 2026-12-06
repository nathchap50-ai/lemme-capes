---
notions: [loi-uniforme-continue]
origine: lemme
relecture: a-relire
---

## Densité de $\mathcal{U}([a,b])$ {#densite}
$f(t)=\frac{1}{b-a}$ si $t\in[a,b]$, $0$ sinon (avec $a<b$).

## Probabilité d'un sous-intervalle {#longueur}
Pour $[c,d]\subset[a,b]$, $P(c\leq X\leq d)=\frac{d-c}{b-a}$ : proportionnelle à la longueur.

## Espérance et variance de $\mathcal{U}([a,b])$ {#esperance-variance}
$E(X)=\frac{a+b}{2}$ et $V(X)=\frac{(b-a)^2}{12}$.

## Fonction de répartition de $\mathcal{U}([a,b])$ {#repartition}
$F_X(x)=0$ si $x<a$, $\frac{x-a}{b-a}$ si $a\leq x\leq b$, $1$ si $x>b$.

## Comment simuler $\mathcal{U}([a,b])$ à partir de $U\sim\mathcal{U}([0,1])$ ? {#simulation}
$a+(b-a)U\sim\mathcal{U}([a,b])$. En revanche, $U^2$ n'est pas uniforme : $P(U^2\leq\frac14)=\frac12$.

## Existe-t-il une loi uniforme sur $\mathbb{R}$ ? {#pas-sur-r}
Non : une fonction constante non nulle n'est pas intégrable sur $\mathbb{R}$, et la fonction nulle n'est pas d'intégrale $1$.
