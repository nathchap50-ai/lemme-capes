---
id: series-deux-variables
titre: "Séries statistiques à deux variables"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[statistique-dispersion]]"]
ouvre_sur: ["[[moindres-carres]]"]
voir_aussi: ["[[covariance]]", "[[representations-donnees]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **série statistique à deux variables** est une famille de couples $(x_i,y_i)_{1\leq i\leq n}$ de mesures de deux caractères quantitatifs sur $n$ individus.

- Le **nuage de points** est l'ensemble des points $M_i(x_i,y_i)$ dans un repère.
- Le **point moyen** est $G(\bar x,\bar y)$.
- La **covariance** est $\operatorname{cov}(x,y)=\dfrac1n\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)=\dfrac1n\sum_{i=1}^nx_iy_i-\bar x\,\bar y$.
- Si $\sigma_x>0$ et $\sigma_y>0$, le **coefficient de corrélation linéaire** est $r=\dfrac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$.

## Énoncé

1. $r\in[-1,1]$ (inégalité de [[cauchy-schwarz|Cauchy-Schwarz]] dans $\mathbb{R}^n$ appliquée aux vecteurs $(x_i-\bar x)_i$ et $(y_i-\bar y)_i$).
2. $|r|=1$ si et seulement si les points du nuage sont alignés sur une droite non parallèle aux axes ; le signe de $r$ est celui de sa pente.
3. $r$ est invariant par changement d'unité : si $x_i'=ax_i+b$ et $y_i'=cy_i+d$ avec $ac>0$, alors $r'=r$ (et $r'=-r$ si $ac<0$).
4. Quand $|r|$ est proche de $1$, un ajustement affine est pertinent (voir [[moindres-carres]]) ; la droite de régression passe par $G$.

## Exemples et contre-exemples

- Points $(-2,4),(-1,1),(0,0),(1,1),(2,4)$, situés sur la parabole $y=x^2$ : $\bar x=0$ et $\sum x_iy_i=-8-1+0+1+8=0$, donc $r=0$, alors que $y$ est une fonction de $x$.
- Une corrélation forte n'indique pas une causalité : ventes de glaces et noyades sont corrélées, la cause commune étant la température.

## Erreurs classiques

- Conclure à une relation de cause à effet à partir d'une valeur de $|r|$ proche de $1$.
- Interpréter $r\approx 0$ comme une absence de lien (il n'y a pas de lien **affine**).
- Confondre interpolation (estimation à l'intérieur de la plage des données) et extrapolation (en dehors), cette dernière étant beaucoup plus risquée.

## À l'oral

Leçon 05 (statistique à une ou deux variables) et leçon 44 (applications à d'autres disciplines). Au lycée, les séries à deux variables et l'ajustement affine sont surtout travaillés dans la voie technologique ; vérifier le programme du niveau visé avant d'en faire un exemple de leçon.
