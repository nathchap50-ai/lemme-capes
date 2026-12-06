---
id: series-deux-variables-calcul-1
type: calcul
titre: "Coefficient de corrélation de quatre points"
notions: [series-deux-variables]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{7\sqrt{2}}{10}'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la série double $(1,2)$, $(2,3)$, $(3,5)$, $(4,6)$. Calcule la valeur exacte du coefficient de corrélation linéaire $r$.

## Indices
1. Calcule d'abord le point moyen $G$.
2. Les écarts à la moyenne simplifient les calculs : $x_i-\bar x$ vaut $-1{,}5$, $-0{,}5$, $0{,}5$, $1{,}5$.

## Étape clé
$\operatorname{cov}(x,y)=\frac74$, $\sigma_x^2=\frac54$, $\sigma_y^2=\frac52$.

## Corrigé
Point moyen : $\bar x=\frac{10}{4}=\frac52$ et $\bar y=\frac{16}{4}=4$.

Écarts : $x_i-\bar x\in\{-\frac32,-\frac12,\frac12,\frac32\}$ et $y_i-\bar y\in\{-2,-1,1,2\}$, dans cet ordre.

- $\operatorname{cov}(x,y)=\frac14\left(3+\frac12+\frac12+3\right)=\frac74$ ;
- $\sigma_x^2=\frac14\left(\frac94+\frac14+\frac14+\frac94\right)=\frac54$ ;
- $\sigma_y^2=\frac14(4+1+1+4)=\frac52$.

Donc
$$
r=\frac{\frac74}{\sqrt{\frac54\times\frac52}}=\frac{\frac74}{\frac{5\sqrt2}{4}}=\frac{7}{5\sqrt2}=\frac{7\sqrt2}{10}\approx 0{,}990.
$$
Les points sont presque alignés, avec une tendance croissante.

## Erreurs fréquentes
- Diviser par $n-1=3$ dans la covariance et par $n=4$ dans les variances : il faut la même convention partout (elle se simplifie alors dans $r$).
- Oublier la racine carrée au dénominateur et diviser par $\sigma_x^2\sigma_y^2$.
