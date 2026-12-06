---
id: moindres-carres-calcul-1
type: calcul
titre: "Droite de régression de quatre points"
notions: [moindres-carres]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: 'y=2{,}2x+0{,}7'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la série double $(0,1)$, $(1,3)$, $(2,4)$, $(3,8)$. Détermine l'équation de la droite de régression de $y$ en $x$ par la méthode des moindres carrés.

## Indices
1. Calcule le point moyen $G$.
2. Le coefficient directeur est $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$.

## Étape clé
$\operatorname{cov}(x,y)=\frac{11}{4}$ et $\sigma_x^2=\frac54$, donc $\hat a=\frac{11}{5}$.

## Corrigé
Point moyen : $\bar x=\frac{6}{4}=\frac32$ et $\bar y=\frac{16}{4}=4$.

Écarts : $x_i-\bar x\in\{-\frac32,-\frac12,\frac12,\frac32\}$ et $y_i-\bar y\in\{-3,-1,0,4\}$, dans cet ordre.

- $\operatorname{cov}(x,y)=\frac14\left(\frac92+\frac12+0+6\right)=\frac{11}{4}$ ;
- $\sigma_x^2=\frac14\left(\frac94+\frac14+\frac14+\frac94\right)=\frac54$.

Donc $\hat a=\frac{11/4}{5/4}=\frac{11}{5}=2{,}2$ et $\hat b=\bar y-\hat a\bar x=4-\frac{11}{5}\times\frac32=4-\frac{33}{10}=\frac{7}{10}=0{,}7$.

La droite de régression a pour équation $y=2{,}2x+0{,}7$. On vérifie qu'elle passe par $G$ : $2{,}2\times 1{,}5+0{,}7=4$.

## Erreurs fréquentes
- Diviser la covariance par $\sigma_x\sigma_y$ : on obtient $r$, pas la pente.
- Calculer $\hat b$ avec un point de la série, par exemple $(0,1)$, au lieu du point moyen.
