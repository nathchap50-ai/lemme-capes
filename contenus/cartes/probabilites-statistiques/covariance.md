---
notions: [covariance]
origine: lemme
relecture: a-relire
---

## Définition de la covariance et formule de calcul {#definition}
$\operatorname{Cov}(X,Y)=E\big((X-E(X))(Y-E(Y))\big)=E(XY)-E(X)E(Y)$.

## Propriétés algébriques de la covariance {#bilinearite}
Forme bilinéaire symétrique positive, $\operatorname{Cov}(X,X)=V(X)$, et $\operatorname{Cov}(aX+b,Y)=a\operatorname{Cov}(X,Y)$ : la constante $b$ disparaît.

## Variance d'une somme avec covariance {#variance-somme}
$V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$ et $V\big(\sum X_i\big)=\sum V(X_i)+2\sum_{i<j}\operatorname{Cov}(X_i,X_j)$.

## Indépendance et covariance nulle {#independance}
Indépendantes $\Rightarrow$ $\operatorname{Cov}(X,Y)=0$. La réciproque est fausse : $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$.

## Coefficient de corrélation : bornes et cas d'égalité {#correlation}
$\rho(X,Y)=\frac{\operatorname{Cov}(X,Y)}{\sigma(X)\sigma(Y)}\in[-1,1]$ (Cauchy-Schwarz) ; $|\rho|=1$ si et seulement si $Y=aX+b$ presque sûrement avec $a\neq 0$, et $\rho$ a le signe de $a$.
