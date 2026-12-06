---
notions: [regle-de-dalembert]
origine: lemme
relecture: a-relire
---

## Énonce la règle de d'Alembert. {#enonce}
$u_n>0$ et $\frac{u_{n+1}}{u_n}\to\ell$. Si $\ell<1$ : convergence. Si $\ell>1$ : divergence grossière. Si $\ell=1$ : pas de conclusion.

## Exemple montrant que le cas $\ell=1$ ne permet pas de conclure ? {#cas-douteux}
$\sum\frac1n$ diverge, $\sum\frac1{n^2}$ converge, et dans les deux cas le rapport tend vers $1$.

## « $\frac{u_{n+1}}{u_n}<1$ pour tout $n$ » suffit-il pour que $\sum u_n$ converge ? {#rapport-inferieur-a-un}
Non : $u_n=\frac1n$. Il faut $\frac{u_{n+1}}{u_n}\leq q$ avec $q<1$ fixé, à partir d'un certain rang.

## Idée de la preuve dans le cas $\ell<1$ ? {#preuve}
Pour $\ell<q<1$ et $n\geq N$, $u_{n+1}\leq qu_n$, donc $u_n\leq u_Nq^{n-N}$ : comparaison avec une série géométrique.

## Nature de $\sum\frac{n!}{n^n}$ ? {#factorielle}
Convergente : le rapport vaut $\left(1+\frac1n\right)^{-n}\to e^{-1}<1$.

## Version de la règle pour une série complexe ? {#complexe}
Si $u_n\neq0$ et $\left|\frac{u_{n+1}}{u_n}\right|\to\ell$ : convergence absolue si $\ell<1$, divergence grossière si $\ell>1$.

## La règle peut-elle ne pas s'appliquer à une série convergente ? {#limite-absente}
Oui : $u_n=\frac{2+(-1)^n}{2^n}$, le rapport alterne entre $\frac16$ et $\frac32$, pourtant $u_n\leq\frac3{2^n}$ et la série converge.
