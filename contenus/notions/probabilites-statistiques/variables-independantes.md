---
id: variables-independantes
titre: "Variables aléatoires indépendantes et sommes"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-aleatoires-finies]]", "[[independance-evenements]]"]
ouvre_sur: ["[[covariance]]", "[[loi-grands-nombres]]"]
voir_aussi: ["[[loi-binomiale]]", "[[variance-ecart-type]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $X$ et $Y$ deux variables aléatoires sur un espace probabilisé fini $(\Omega,P)$. Elles sont **indépendantes** si, pour tous $x\in X(\Omega)$ et $y\in Y(\Omega)$,
$$
P\big((X=x)\cap(Y=y)\big)=P(X=x)\,P(Y=y).
$$
Les variables $X_1,\dots,X_n$ sont **mutuellement indépendantes** si, pour tous $x_1,\dots,x_n$, $P\big(\bigcap_{i=1}^n(X_i=x_i)\big)=\prod_{i=1}^nP(X_i=x_i)$ ; cela entraîne la même factorisation pour toute sous-famille. Comme pour les événements (voir [[independance-evenements]]), l'indépendance deux à deux ne suffit pas.

## Énoncé

Soient $X,Y$ indépendantes (cadre fini).

1. Pour toutes parties $A,B$ de $\mathbb{R}$, les événements $(X\in A)$ et $(Y\in B)$ sont indépendants ; pour toutes fonctions $f,g$, les variables $f(X)$ et $g(Y)$ sont indépendantes.
2. $E(XY)=E(X)E(Y)$.
3. $V(X+Y)=V(X)+V(Y)$. Plus généralement, si $X_1,\dots,X_n$ sont **deux à deux** indépendantes, $V\big(\sum X_i\big)=\sum V(X_i)$.
4. **Somme de Bernoulli.** Si $X_1,\dots,X_n$ sont mutuellement indépendantes de même loi $\mathcal{B}(p)$, alors $S_n=X_1+\dots+X_n$ suit la loi $\mathcal{B}(n,p)$, d'où $E(S_n)=np$ et $V(S_n)=np(1-p)$ (voir [[loi-binomiale]]).

Loi d'une somme : $P(X+Y=s)=\sum_{x\in X(\Omega)}P(X=x)\,P(Y=s-x)$.

## Exemples et contre-exemples

- **Covariance nulle sans indépendance.** $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$. $E(XY)=E(X^3)=0=E(X)E(Y)$, mais $P(X=0,Y=1)=0\neq\frac13\cdot\frac23$.
- La réciproque du point 2 est donc fausse : $E(XY)=E(X)E(Y)$ n'entraîne pas l'indépendance.

## Erreurs classiques

- Déduire l'indépendance de $E(XY)=E(X)E(Y)$.
- Additionner les variances sans justifier l'indépendance.
- Identifier une loi binomiale sans vérifier (et écrire) le nombre d'épreuves, leur indépendance et la probabilité commune de succès, point relevé par le jury bac+3 2026.

## À l'oral

Leçon 03 et oral 1 bac+3 (notion souvent mise en jeu avec la loi binomiale). En terminale, l'indépendance de variables est utilisée pour la somme de variables de Bernoulli et l'échantillon de taille $n$.
