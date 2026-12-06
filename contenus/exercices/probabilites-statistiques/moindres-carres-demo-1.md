---
id: moindres-carres-demo-1
type: demonstration
titre: "Existence et unicité de la droite des moindres carrés"
notions: [moindres-carres]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(x_i,y_i)_{1\leq i\leq n}$ une série double avec $\sigma_x>0$. Pour $(a,b)\in\mathbb{R}^2$, on pose $S(a,b)=\sum_{i=1}^n\big(y_i-ax_i-b\big)^2$.

Démontre que $S$ admet un minimum atteint en un unique couple $(\hat a,\hat b)$, avec $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$ et $\hat b=\bar y-\hat a\bar x$, et que ce minimum vaut $n\sigma_y^2(1-r^2)$ lorsque $\sigma_y>0$.

## Indices
1. À $a$ fixé, $S(a,b)$ est la somme des carrés des écarts des nombres $z_i=y_i-ax_i$ à $b$.
2. Une telle somme est minimale lorsque $b$ est la moyenne des $z_i$.
3. Il reste alors un trinôme du second degré en $a$.

## Étape clé
$S(a,b)\geq S(a,\bar y-a\bar x)=n\left(\sigma_x^2a^2-2\operatorname{cov}(x,y)\,a+\sigma_y^2\right)$.

## Corrigé
**Étape 1 : $a$ fixé.** Posons $z_i=y_i-ax_i$, de moyenne $\bar z=\bar y-a\bar x$. Alors $S(a,b)=\sum_i(z_i-b)^2$. En écrivant $z_i-b=(z_i-\bar z)+(\bar z-b)$ et en utilisant $\sum_i(z_i-\bar z)=0$, on obtient
$$
S(a,b)=\sum_i(z_i-\bar z)^2+n(\bar z-b)^2\geq S(a,\bar z),
$$
avec égalité si et seulement si $b=\bar y-a\bar x$.

**Étape 2 : minimisation en $a$.** On a $z_i-\bar z=(y_i-\bar y)-a(x_i-\bar x)$, donc
$$
g(a)=S(a,\bar y-a\bar x)=\sum_i\big((y_i-\bar y)-a(x_i-\bar x)\big)^2=n\left(\sigma_x^2a^2-2\operatorname{cov}(x,y)\,a+\sigma_y^2\right).
$$
C'est un trinôme en $a$ de coefficient dominant $n\sigma_x^2>0$ : il admet un unique minimum, en $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$.

**Conclusion.** Pour tout $(a,b)$, $S(a,b)\geq g(a)\geq g(\hat a)=S(\hat a,\hat b)$ avec $\hat b=\bar y-\hat a\bar x$. Il y a égalité partout si et seulement si $a=\hat a$ et $b=\bar y-a\bar x=\hat b$ : le minimum est atteint en un unique couple.

**Valeur du minimum.** 
$$
g(\hat a)=n\left(\sigma_y^2-\frac{\operatorname{cov}(x,y)^2}{\sigma_x^2}\right)=n\sigma_y^2\left(1-\frac{\operatorname{cov}(x,y)^2}{\sigma_x^2\sigma_y^2}\right)=n\sigma_y^2(1-r^2).
$$
On retrouve au passage $|r|\leq 1$, puisque $S\geq 0$.

## Erreurs fréquentes
- Annuler les deux dérivées partielles sans justifier que le point critique est un minimum global.
- Oublier l'hypothèse $\sigma_x>0$ : si tous les $x_i$ sont égaux, la pente n'est pas déterminée.
