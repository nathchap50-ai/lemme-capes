---
notions: [sous-espaces-vectoriels]
origine: lemme
relecture: a-relire
---

## Caractérisation d'un sous-espace vectoriel {#caracterisation}
$F\subset E$ est un sous-espace vectoriel de $E$ si et seulement si $0_E\in F$ et, pour tous $x,y\in F$ et $\lambda\in\mathbb{K}$, $\lambda x+y\in F$.

## Intersection et réunion de sous-espaces {#intersection-reunion}
Toute intersection de sous-espaces est un sous-espace. La réunion $F\cup G$ n'en est un que si $F\subset G$ ou $G\subset F$.

## Qu'est-ce que $\operatorname{Vect}(A)$ ? {#vect}
Le plus petit sous-espace contenant $A$ : l'ensemble des combinaisons linéaires **finies** d'éléments de $A$. Par convention $\operatorname{Vect}(\varnothing)=\{0_E\}$.

## Pourquoi $\{(x,y)\in\mathbb{R}^2,\ x+y=1\}$ n'est-il pas un sous-espace ? {#affine}
Il ne contient pas $(0,0)$. C'est une droite affine, qui ne passe pas par l'origine.

## La réunion des deux axes de $\mathbb{R}^2$ : quelle condition échoue ? {#axes}
Elle contient $0$ et est stable par multiplication par un scalaire, mais pas par addition : $(1,0)+(0,1)=(1,1)$.

## Ensemble des solutions de $AX=B$ : sous-espace ou non ? {#systeme}
C'est un sous-espace de $\mathcal{M}_{p,1}(\mathbb{K})$ si et seulement si $B=0$ (système homogène). Si $B\neq 0$, la colonne nulle n'est pas solution.
