---
notions: [statistique-dispersion]
origine: lemme
relecture: a-relire
---

## Variance et écart-type d'une série statistique {#variance}
$V=\frac1N\sum_{i=1}^pn_i(x_i-\bar x)^2$ et $\sigma=\sqrt V$, dans l'unité des données.

## Formule de König-Huygens pour une série {#konig}
$V=\frac1N\sum_in_ix_i^2-\bar x^2$ : moyenne des carrés moins carré de la moyenne.

## Effet d'une transformation affine $y_i=ax_i+b$ {#affine}
$V_y=a^2V_x$, $\sigma_y=|a|\sigma_x$ ; l'étendue et l'écart interquartile sont multipliés par $|a|$.

## Écart interquartile : définition et intérêt {#interquartile}
$Q_3-Q_1$ ; $[Q_1,Q_3]$ contient au moins la moitié des données. Il est robuste aux valeurs extrêmes, et se lit avec la médiane.

## Pourquoi ne pas mesurer la dispersion par la moyenne des écarts $x_i-\bar x$ ? {#ecarts}
Parce qu'elle est toujours nulle : $\sum_in_i(x_i-\bar x)=0$. On élève les écarts au carré (variance) ou l'on prend leurs valeurs absolues.

## Variance « corrigée » des calculatrices {#corrigee}
$s^2=\frac{1}{N-1}\sum(x_i-\bar x)^2$ (touche $s_x$ ou $\sigma_{n-1}$) sert en statistique inférentielle ; la variance d'une série au lycée divise par $N$ ($\sigma_x$).
