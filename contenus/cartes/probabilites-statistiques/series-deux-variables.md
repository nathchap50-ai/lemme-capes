---
notions: [series-deux-variables]
origine: lemme
relecture: a-relire
---

## Point moyen et covariance d'une série double {#covariance}
$G(\bar x,\bar y)$ et $\operatorname{cov}(x,y)=\frac1n\sum_i(x_i-\bar x)(y_i-\bar y)=\frac1n\sum_ix_iy_i-\bar x\bar y$.

## Coefficient de corrélation linéaire {#r}
$r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$ (si $\sigma_x,\sigma_y>0$), dans $[-1,1]$ par Cauchy-Schwarz dans $\mathbb{R}^n$.

## Quand a-t-on $|r|=1$ ? {#alignement}
Si et seulement si les points sont alignés sur une droite non parallèle aux axes ; $r$ a le signe de sa pente.

## Que dit $r=0$ ? {#r-nul}
Qu'il n'y a pas de lien **affine**. Les points $(-2,4)$, $(-1,1)$, $(0,0)$, $(1,1)$, $(2,4)$, sur la parabole $y=x^2$, donnent $r=0$.

## Effet d'un changement d'unités sur $r$ {#unites}
Si $x_i'=ax_i+b$ et $y_i'=cy_i+d$, alors $r'=r$ si $ac>0$ et $r'=-r$ si $ac<0$.

## Corrélation et causalité {#causalite}
Une forte corrélation n'établit pas un lien de cause : ventes de glaces et noyades sont corrélées par l'intermédiaire de la température.
