---
id: variables-independantes-demo-1
type: demonstration
titre: "Espérance d'un produit de variables indépendantes"
notions: [variables-independantes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [variance-additive-sans-independance]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $X$ et $Y$ deux variables aléatoires indépendantes sur un espace probabilisé fini.

1. Démontre que $E(XY)=E(X)E(Y)$.
2. En déduis que $V(X+Y)=V(X)+V(Y)$.

## Indices
1. Les événements $(X=x)\cap(Y=y)$, pour $(x,y)\in X(\Omega)\times Y(\Omega)$, forment un système complet.
2. Sur $(X=x)\cap(Y=y)$, la variable $XY$ vaut $xy$.
3. Pour la question 2, développe $V(X+Y)=E\big((X+Y)^2\big)-E(X+Y)^2$.

## Étape clé
Écrire $E(XY)$ comme une somme double sur les valeurs du couple, puis factoriser grâce à l'indépendance.

## Corrigé
**1.** Les événements $(X=x)\cap(Y=y)$, $(x,y)\in X(\Omega)\times Y(\Omega)$, sont deux à deux incompatibles et de réunion $\Omega$ ; sur chacun, $XY$ vaut $xy$. En regroupant les issues selon ces événements,
$$
E(XY)=\sum_{x\in X(\Omega)}\sum_{y\in Y(\Omega)}xy\,P\big((X=x)\cap(Y=y)\big)=\sum_{x}\sum_{y}xy\,P(X=x)P(Y=y),
$$
par indépendance. La somme double se factorise :
$$
E(XY)=\Big(\sum_xxP(X=x)\Big)\Big(\sum_yyP(Y=y)\Big)=E(X)E(Y).
$$

**2.** Par linéarité, $E\big((X+Y)^2\big)=E(X^2)+2E(XY)+E(Y^2)$ et $E(X+Y)^2=E(X)^2+2E(X)E(Y)+E(Y)^2$. En soustrayant,
$$
V(X+Y)=V(X)+V(Y)+2\big(E(XY)-E(X)E(Y)\big)=V(X)+V(Y),
$$
d'après la question 1.

## Erreurs fréquentes
- Écrire directement $E(XY)=\sum xyP(X=x)P(Y=y)$ sans dire où sert l'indépendance.
- Oublier que l'additivité de la variance repose seulement sur $E(XY)=E(X)E(Y)$ : une covariance nulle suffit.
