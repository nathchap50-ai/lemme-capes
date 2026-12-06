---
id: moindres-carres
titre: "Ajustement affine par les moindres carrés"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-deux-variables]]"]
ouvre_sur: []
voir_aussi: ["[[covariance]]", "[[projections-orthogonales]]", "[[points-critiques-deux-variables]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $(x_i,y_i)_{1\leq i\leq n}$ une série statistique à deux variables avec $\sigma_x>0$ (les $x_i$ ne sont pas tous égaux). La fonction
$$
S(a,b)=\sum_{i=1}^n\big(y_i-(ax_i+b)\big)^2
$$
atteint son minimum sur $\mathbb{R}^2$ en un unique couple $(\hat a,\hat b)$ :
$$
\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2},\qquad\hat b=\bar y-\hat a\,\bar x.
$$
La droite $y=\hat ax+\hat b$ est la **droite de régression de $y$ en $x$** (ou droite des moindres carrés) ; elle passe par le point moyen $G(\bar x,\bar y)$.

Preuves possibles : à $a$ fixé, $b\mapsto S(a,b)$ est un trinôme minimal en $b=\bar y-a\bar x$ ; on se ramène alors à un trinôme en $a$. Ou bien : $(\hat ax_i+\hat b)_i$ est le projeté orthogonal de $(y_i)_i$ sur $\operatorname{Vect}\big((x_i)_i,(1)_i\big)$ dans $\mathbb{R}^n$ (voir [[projections-orthogonales]]).

Le minimum vaut $S(\hat a,\hat b)=n\sigma_y^2(1-r^2)$, où $r$ est le coefficient de corrélation : l'ajustement est d'autant meilleur que $|r|$ est proche de $1$.

## Exemples et contre-exemples

- Points $(1,2),(2,3),(3,5),(4,6)$ : $\bar x=2{,}5$, $\bar y=4$, $\sigma_x^2=1{,}25$, $\operatorname{cov}(x,y)=\frac{2+6+15+24}{4}-10=1{,}75$. D'où $\hat a=1{,}4$, $\hat b=0{,}5$ : droite $y=1{,}4x+0{,}5$.
- La droite de régression de $x$ en $y$ ($x=a'y+b'$, $a'=\frac{\operatorname{cov}}{\sigma_y^2}$) est en général **différente** ; les deux droites coïncident si et seulement si $|r|=1$.
- Ajustement par changement de variable : si $y\approx ke^{cx}$, on ajuste $\ln y$ en $x$ (à condition que les $y_i$ soient strictement positifs).

## Erreurs classiques

- Minimiser les distances orthogonales à la droite au lieu des écarts verticaux $y_i-(ax_i+b)$.
- Écrire $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$ (c'est $r$) ou diviser par $\sigma_y^2$.
- Utiliser la droite pour extrapoler loin de la plage des données sans justification.

## À l'oral

Leçon 05 et leçon 44 ; l'interprétation par projection orthogonale relève du niveau licence et nourrit l'échange avec le jury. À l'écrit bac+3, le programme mentionne explicitement la méthode des moindres carrés, l'interpolation et l'extrapolation.
