---
notions: [loi-binomiale]
origine: lemme
relecture: a-relire
---

## Loi de Bernoulli : définition, espérance, variance {#bernoulli}
$X(\Omega)\subset\{0,1\}$, $P(X=1)=p$, $P(X=0)=1-p$ ; $E(X)=p$, $V(X)=p(1-p)$.

## Définition de la loi binomiale $\mathcal{B}(n,p)$ {#definition}
$P(X=k)=\binom nk p^k(1-p)^{n-k}$ pour $k\in\llbracket 0,n\rrbracket$.

## Les trois conditions pour reconnaître une loi binomiale {#conditions}
Un nombre $n$ fixé d'épreuves de Bernoulli, de même probabilité de succès $p$, mutuellement indépendantes ; $X$ compte les succès.

## Espérance et variance de $\mathcal{B}(n,p)$ {#esperance-variance}
$E(X)=np$, $V(X)=np(1-p)$, $\sigma(X)=\sqrt{np(1-p)}$.

## Calcul rapide de $P(X\geq 1)$ {#au-moins-un}
$P(X\geq 1)=1-P(X=0)=1-(1-p)^n$.

## Tirages sans remise et loi binomiale {#sans-remise}
Le nombre de boules rouges tirées sans remise ne suit pas une loi binomiale : les tirages ne sont pas indépendants (loi hypergéométrique).
