---
notions: [loi-de-poisson]
origine: lemme
relecture: a-relire
---

## Définition de $\mathcal{P}(\lambda)$ {#definition}
Pour $\lambda>0$ : $X(\Omega)\subset\mathbb{N}$ et $P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$ pour tout $k\in\mathbb{N}$.

## Espérance et variance de $\mathcal{P}(\lambda)$ {#esperance-variance}
$E(X)=V(X)=\lambda$, donc $\sigma(X)=\sqrt\lambda$.

## Somme de deux variables de Poisson {#somme}
Si $X\sim\mathcal{P}(\lambda)$ et $Y\sim\mathcal{P}(\mu)$ sont **indépendantes**, $X+Y\sim\mathcal{P}(\lambda+\mu)$.

## Approximation de la loi binomiale par la loi de Poisson {#approximation}
Si $X_n\sim\mathcal{B}(n,p_n)$ avec $np_n\to\lambda>0$, alors $P(X_n=k)\to e^{-\lambda}\frac{\lambda^k}{k!}$ pour tout $k$ (événements rares).

## Relation entre deux probabilités successives {#recurrence}
$P(X=k+1)=\frac{\lambda}{k+1}P(X=k)$ : les probabilités croissent tant que $k+1<\lambda$, puis décroissent.
