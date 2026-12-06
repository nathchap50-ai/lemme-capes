---
notions: [statistique-position]
origine: lemme
relecture: a-relire
---

## Moyenne d'une série donnée par valeurs et effectifs {#moyenne}
$\bar x=\frac1N\sum_{i=1}^pn_ix_i=\sum_{i=1}^pf_ix_i$, avec $N=\sum n_i$ et $f_i=\frac{n_i}{N}$.

## Moyenne de la réunion de deux séries {#reunion}
$\frac{N_1\bar x_1+N_2\bar x_2}{N_1+N_2}$ : moyenne des moyennes **pondérée** par les effectifs. Classes de $10$ (moyenne $12$) et $30$ élèves (moyenne $8$) : $9$, pas $10$.

## Définition de la médiane {#mediane}
On range les $N$ données (répétées selon leurs effectifs) : $y_1\leq\dots\leq y_N$. $N$ impair : $y_{(N+1)/2}$ ; $N$ pair : usuellement $\frac{y_{N/2}+y_{N/2+1}}{2}$.

## Définition des quartiles au lycée {#quartiles}
$Q_1$ est la plus petite donnée $y_k$ telle qu'au moins $25\,\%$ des données soient inférieures ou égales à $y_k$ : $Q_1=y_{\lceil N/4\rceil}$ ; de même $Q_3=y_{\lceil 3N/4\rceil}$. D'autres conventions existent.

## Effet d'une transformation affine sur la moyenne {#affine}
Si $y_i=ax_i+b$, alors $\bar y=a\bar x+b$. On a aussi $\sum_in_i(x_i-\bar x)=0$.

## Moyenne ou médiane face à une valeur extrême ? {#robustesse}
La médiane est peu sensible aux valeurs extrêmes, la moyenne l'est beaucoup. Série $2,3,3,5,7,8,30$ : moyenne $\approx 8{,}3$, médiane $5$.
