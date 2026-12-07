---
id: moindres-carres-calcul-1
type: calcul
titre: "Les deux droites de régression de quatre points"
notions: [moindres-carres]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'y=2{,}2x+0{,}7\text{ ; }x=\frac{11y-5}{26}\text{ ; }r^2=\frac{121}{130}'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la série double $(0,1)$, $(1,3)$, $(2,4)$, $(3,8)$.
1. Détermine l'équation de la droite de régression de $y$ en $x$ par la méthode des moindres carrés.
2. Détermine la droite de régression de $x$ en $y$, écrite $x=\hat a'y+\hat b'$. Démontre que, pour toute série double avec $\sigma_x>0$ et $\sigma_y>0$, on a $\hat a\,\hat a'=r^2$, puis déduis-en $r^2$ pour cette série.

## Indices
1. Calcule le point moyen $G$.
2. Le coefficient directeur est $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$.
3. Pour la question 2, échange les rôles de $x$ et $y$ : $\hat a'=\frac{\operatorname{cov}(x,y)}{\sigma_y^2}$.

## Étape clé
$\operatorname{cov}(x,y)=\frac{11}{4}$ et $\sigma_x^2=\frac54$, donc $\hat a=\frac{11}{5}$.

## Corrigé
**1.** Point moyen : $\bar x=\frac{6}{4}=\frac32$ et $\bar y=\frac{16}{4}=4$.

Écarts : $x_i-\bar x\in\{-\frac32,-\frac12,\frac12,\frac32\}$ et $y_i-\bar y\in\{-3,-1,0,4\}$, dans cet ordre.

- $\operatorname{cov}(x,y)=\frac14\left(\frac92+\frac12+0+6\right)=\frac{11}{4}$ ;
- $\sigma_x^2=\frac14\left(\frac94+\frac14+\frac14+\frac94\right)=\frac54$.

Donc $\hat a=\frac{11/4}{5/4}=\frac{11}{5}=2{,}2$ et $\hat b=\bar y-\hat a\bar x=4-\frac{11}{5}\times\frac32=4-\frac{33}{10}=\frac{7}{10}=0{,}7$.

La droite de régression a pour équation $y=2{,}2x+0{,}7$. On vérifie qu'elle passe par $G$ : $2{,}2\times 1{,}5+0{,}7=4$.

**2.** Ici $\sigma_y^2=\frac14(9+1+0+16)=\frac{13}{2}$. En échangeant les rôles de $x$ et $y$,
$$
\hat a'=\frac{\operatorname{cov}(x,y)}{\sigma_y^2}=\frac{11/4}{13/2}=\frac{11}{26},\qquad\hat b'=\bar x-\hat a'\bar y=\frac32-\frac{44}{26}=-\frac{5}{26},
$$
soit $x=\frac{11y-5}{26}$.

Dans le cas général,
$$
\hat a\,\hat a'=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}\times\frac{\operatorname{cov}(x,y)}{\sigma_y^2}=\left(\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}\right)^2=r^2.
$$
Pour cette série, $r^2=\frac{11}{5}\times\frac{11}{26}=\frac{121}{130}\approx 0{,}931$, et $r=\frac{11}{\sqrt{130}}\approx 0{,}965$ (positif, comme la covariance). Comme $r^2<1$, les deux droites sont distinctes : dans le plan $(x,y)$, la seconde a pour pente $\frac{1}{\hat a'}=\frac{26}{11}\approx 2{,}36$, contre $2{,}2$ pour la première.

## Erreurs fréquentes
- Diviser la covariance par $\sigma_x\sigma_y$ : on obtient $r$, pas la pente.
- Calculer $\hat b$ avec un point de la série, par exemple $(0,1)$, au lieu du point moyen.
