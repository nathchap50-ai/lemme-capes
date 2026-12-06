---
id: variance-ecart-type
titre: "Variance et écart-type"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[esperance]]"]
ouvre_sur: ["[[covariance]]", "[[variables-discretes]]", "[[inegalite-bienayme-tchebychev]]"]
voir_aussi: ["[[statistique-dispersion]]", "[[variables-independantes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $X$ une variable aléatoire réelle sur un espace probabilisé fini. La **variance** de $X$ est
$$
V(X)=E\big((X-E(X))^2\big)=\sum_{x\in X(\Omega)}\big(x-E(X)\big)^2P(X=x),
$$
et son **écart-type** est $\sigma(X)=\sqrt{V(X)}$, qui s'exprime dans la même unité que $X$. Dans le cas discret infini ou à densité, on suppose $E(X^2)$ finie.

## Énoncé

1. $V(X)\geq 0$, et $V(X)=0$ si et seulement si $X$ est constante presque sûrement (égale à $E(X)$ avec probabilité $1$).
2. **Formule de König-Huygens.** $V(X)=E(X^2)-E(X)^2$.
3. Pour $a,b\in\mathbb{R}$ : $V(aX+b)=a^2V(X)$ et $\sigma(aX+b)=|a|\,\sigma(X)$.
4. Si $X$ et $Y$ sont **indépendantes**, $V(X+Y)=V(X)+V(Y)$. Sans indépendance, $V(X+Y)=V(X)+V(Y)+2\operatorname{Cov}(X,Y)$ (voir [[covariance]]).
5. Si $\sigma(X)>0$, la variable $\dfrac{X-E(X)}{\sigma(X)}$ est **centrée réduite** : espérance $0$, variance $1$.

## Exemples et contre-exemples

- Dé équilibré : $E(X)=\frac72$, $E(X^2)=\frac{91}{6}$, donc $V(X)=\frac{91}{6}-\frac{49}{4}=\frac{35}{12}$.
- Sans indépendance, la variance n'est pas additive : $V(X+X)=V(2X)=4V(X)\neq 2V(X)$ dès que $V(X)\neq 0$.
- $V(X-Y)=V(X)+V(Y)$ pour $X,Y$ indépendantes : la variance d'une différence n'est pas la différence des variances.

## Erreurs classiques

- Écrire $V(aX+b)=aV(X)+b$ ou $V(-X)=-V(X)$.
- Écrire $V(X-Y)=V(X)-V(Y)$.
- Additionner des variances sans indépendance (ou sans covariance nulle).
- Additionner des écarts-types : $\sigma(X+Y)\neq\sigma(X)+\sigma(Y)$ en général, même avec indépendance.

## À l'oral

Leçon 03 et leçon 05 (analogie avec la variance d'une série statistique, voir [[statistique-dispersion]]). En première, variance et écart-type sont introduits comme mesures de dispersion autour de l'espérance ; l'additivité pour des variables indépendantes est vue en terminale.
