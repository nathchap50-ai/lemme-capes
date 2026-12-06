---
notions: [loi-exponentielle]
origine: lemme
relecture: a-relire
---

## Densité de $\mathcal{E}(\lambda)$ {#densite}
Pour $\lambda>0$ : $f(t)=\lambda e^{-\lambda t}$ si $t\geq 0$, $0$ si $t<0$.

## Fonction de survie $P(X>x)$ {#survie}
Pour $x\geq 0$, $P(X>x)=e^{-\lambda x}$ et $P(X\leq x)=1-e^{-\lambda x}$.

## Espérance et variance de $\mathcal{E}(\lambda)$ {#esperance-variance}
$E(X)=\frac1\lambda$ et $V(X)=\frac{1}{\lambda^2}$. Une durée moyenne de $1000$ h correspond à $\lambda=0{,}001$.

## Énonce la propriété d'absence de mémoire {#memoire}
Pour tous $s,t\geq 0$ : $P_{(X>s)}(X>s+t)=P(X>t)$. Un composant qui a déjà fonctionné $s$ heures se comporte comme un neuf.

## Médiane de $\mathcal{E}(\lambda)$ {#mediane}
$\frac{\ln 2}{\lambda}$, solution de $1-e^{-\lambda m}=\frac12$ ; elle est inférieure à la moyenne $\frac1\lambda$.

## Minimum de deux durées exponentielles indépendantes {#minimum}
Si $X\sim\mathcal{E}(\lambda)$ et $Y\sim\mathcal{E}(\mu)$ sont indépendantes, $\min(X,Y)\sim\mathcal{E}(\lambda+\mu)$, car $P(\min>t)=e^{-\lambda t}e^{-\mu t}$.
