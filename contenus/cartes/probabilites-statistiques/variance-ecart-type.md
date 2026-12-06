---
notions: [variance-ecart-type]
origine: lemme
relecture: a-relire
---

## Définition de la variance et de l'écart-type {#definition}
$V(X)=E\big((X-E(X))^2\big)$ et $\sigma(X)=\sqrt{V(X)}$, qui a l'unité de $X$.

## Formule de König-Huygens {#konig}
$V(X)=E(X^2)-E(X)^2$.

## $V(aX+b)$ et $\sigma(aX+b)$ {#affine}
$V(aX+b)=a^2V(X)$ et $\sigma(aX+b)=|a|\sigma(X)$. En particulier $V(-X)=V(X)$ et une constante ajoutée ne change pas la variance.

## Quand la variance est-elle nulle ? {#nulle}
Si et seulement si $X$ est presque sûrement constante, égale à $E(X)$.

## Variance d'une somme, d'une différence {#somme}
Si $X$ et $Y$ sont indépendantes : $V(X+Y)=V(X-Y)=V(X)+V(Y)$. En général, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$.

## Variable centrée réduite associée à $X$ {#centree-reduite}
Si $\sigma(X)>0$, $Z=\dfrac{X-E(X)}{\sigma(X)}$ vérifie $E(Z)=0$ et $V(Z)=1$.
