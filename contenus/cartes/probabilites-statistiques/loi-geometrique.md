---
notions: [loi-geometrique]
origine: lemme
relecture: a-relire
---

## Définition de $\mathcal{G}(p)$ (rang du premier succès) {#definition}
Pour $p\in\,]0,1]$ : $X(\Omega)\subset\mathbb{N}^*$ et $P(X=k)=(1-p)^{k-1}p$ pour $k\geq 1$.

## Que vaut $P(X>n)$ ? {#queue}
$(1-p)^n$ : les $n$ premiers essais sont des échecs.

## Espérance et variance de $\mathcal{G}(p)$ {#esperance-variance}
$E(X)=\frac1p$ et $V(X)=\frac{1-p}{p^2}$.

## Énonce la propriété d'absence de mémoire {#memoire}
Pour $p\in\,]0,1[$ et $m,n\in\mathbb{N}$ : $P_{(X>n)}(X>n+m)=P(X>m)$. Avoir déjà échoué $n$ fois ne rapproche pas du succès.

## L'autre convention : nombre d'échecs avant le premier succès {#convention}
$Y=X-1$, à valeurs dans $\mathbb{N}$ : $P(Y=k)=(1-p)^kp$, $E(Y)=\frac{1-p}{p}$, même variance $\frac{1-p}{p^2}$. Vérifier la convention de l'énoncé.
