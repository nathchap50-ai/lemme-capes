---
notions: [moindres-carres]
origine: lemme
relecture: a-relire
---

## Quelle quantité la méthode des moindres carrés minimise-t-elle ? {#critere}
$S(a,b)=\sum_i\big(y_i-(ax_i+b)\big)^2$ : la somme des carrés des écarts **verticaux**, pas des distances orthogonales à la droite.

## Coefficients de la droite de régression de $y$ en $x$ {#coefficients}
$\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$ et $\hat b=\bar y-\hat a\bar x$ (si $\sigma_x>0$).

## Par quel point passe la droite de régression ? {#point-moyen}
Par le point moyen $G(\bar x,\bar y)$, puisque $\hat b=\bar y-\hat a\bar x$.

## Valeur du minimum $S(\hat a,\hat b)$ {#minimum}
$n\sigma_y^2(1-r^2)$ : l'ajustement est d'autant meilleur que $|r|$ est proche de $1$.

## Droites de régression de $y$ en $x$ et de $x$ en $y$ {#deux-droites}
Elles passent toutes deux par $G$ mais sont en général distinctes ; elles coïncident si et seulement si $|r|=1$.

## Ajuster un modèle exponentiel $y\approx ke^{cx}$ {#changement-variable}
On ajuste $z=\ln y$ en $x$ par une droite (les $y_i$ doivent être strictement positifs), puis $k=e^{\hat b}$ et $c=\hat a$.
