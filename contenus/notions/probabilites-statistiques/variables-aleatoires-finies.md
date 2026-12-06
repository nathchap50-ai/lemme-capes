---
id: variables-aleatoires-finies
titre: "Variables aléatoires sur un univers fini et loi"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[espaces-probabilises-finis]]"]
ouvre_sur: ["[[esperance]]", "[[loi-uniforme-discrete]]", "[[loi-binomiale]]", "[[variables-independantes]]"]
voir_aussi: ["[[variables-discretes]]", "[[image-directe-reciproque]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(\Omega,P)$ un espace probabilisé fini.

- Une **variable aléatoire** (réelle) sur $\Omega$ est une application $X:\Omega\to\mathbb{R}$. Son ensemble de valeurs $X(\Omega)$ est fini.
- Pour $x\in\mathbb{R}$, $(X=x)$ désigne l'événement $X^{-1}(\{x\})=\{\omega\in\Omega : X(\omega)=x\}$ ; de même $(X\leq x)$, $(X\in A)$.
- La **loi** de $X$ est la probabilité $P_X$ sur $X(\Omega)$ définie par $P_X(A)=P(X\in A)$. Elle est entièrement déterminée par la famille $\big(P(X=x)\big)_{x\in X(\Omega)}$, de réels positifs de somme $1$.
- La **fonction de répartition** de $X$ est $F_X:x\mapsto P(X\leq x)$, définie sur $\mathbb{R}$.

## Énoncé

1. Les événements $(X=x)$, $x\in X(\Omega)$, forment un système complet : $\sum_{x\in X(\Omega)}P(X=x)=1$.
2. **Transfert.** Si $f:X(\Omega)\to\mathbb{R}$, alors $f(X)=f\circ X$ est une variable aléatoire, et sa loi se déduit de celle de $X$ : $P(f(X)=y)=\sum_{x\,:\,f(x)=y}P(X=x)$.
3. $F_X$ est croissante, continue à droite, en escalier, nulle avant $\min X(\Omega)$, égale à $1$ à partir de $\max X(\Omega)$, et $P(X=x)=F_X(x)-\lim_{t\to x^-}F_X(t)$.

## Exemples et contre-exemples

- Deux lancers d'un dé équilibré, $S$ = somme. $S(\Omega)=\llbracket 2,12\rrbracket$ et $P(S=k)=\frac{6-|k-7|}{36}$.
- Deux variables peuvent avoir la même loi sans être égales : pour un lancer de pièce équilibrée, $X=\mathbf{1}_{\{P\}}$ et $Y=1-X$ suivent toutes deux la loi de Bernoulli de paramètre $\frac12$, mais $X\neq Y$ en toute issue.

## Erreurs classiques

- Confondre la variable $X$ (une fonction), l'événement $(X=k)$ et le nombre $P(X=k)$ ; le rapport du jury bac+3 2026 le signale explicitement.
- Donner une loi sans vérifier que la somme des probabilités vaut $1$, ou en oubliant des valeurs prises par $X$.
- Écrire $P(X^2=4)=P(X=2)$ quand $-2\in X(\Omega)$.

## À l'oral

Leçon 03 (variables aléatoires discrètes). En première, la variable aléatoire est présentée comme une fonction qui associe un nombre à chaque issue, et sa loi sous forme de tableau.
