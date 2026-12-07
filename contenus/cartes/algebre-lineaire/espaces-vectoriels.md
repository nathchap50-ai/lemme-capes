---
notions: [espaces-vectoriels]
origine: lemme
relecture: a-relire
---

## Que faut-il vérifier pour qu'un ensemble $E$ muni de $+$ et d'une loi externe soit un $\mathbb{K}$-espace vectoriel ? {#axiomes}
$+$ est associative et commutative, a un neutre $0_E$, tout $x$ a un opposé ; et pour tous $\lambda,\mu\in\mathbb{K}$, $x,y\in E$ : $\lambda(x+y)=\lambda x+\lambda y$, $(\lambda+\mu)x=\lambda x+\mu x$, $\lambda(\mu x)=(\lambda\mu)x$ et $1\cdot x=x$.

## Quand a-t-on $\lambda x=0_E$ ? {#produit-nul}
Si et seulement si $\lambda=0$ ou $x=0_E$. Si $\lambda\neq 0$, on multiplie par $\lambda^{-1}$ : $x=\lambda^{-1}(\lambda x)=\lambda^{-1}0_E=0_E$.

## Méthode usuelle pour montrer qu'un ensemble est un espace vectoriel {#methode}
Montrer que c'est un sous-espace vectoriel d'un espace de référence ($\mathbb{K}^n$, $\mathcal{M}_{n,p}(\mathbb{K})$, $\mathbb{K}^{\mathbb{N}}$, $\mathcal{F}(X,\mathbb{K})$) : non vide, stable par combinaison linéaire.

## $\mathbb{R}_+$, avec les lois usuelles, est-il un $\mathbb{R}$-espace vectoriel ? {#r-plus}
Non : $1$ n'a pas d'opposé dans $\mathbb{R}_+$, et $(-1)\cdot 1\notin\mathbb{R}_+$.

## Dans $\mathbb{R}_+^*$ muni de $x\oplus y=xy$ et $\lambda\cdot x=x^{\lambda}$, quels sont le vecteur nul et l'opposé de $x$ ? {#exotique}
Le vecteur nul est $1$ (car $x\oplus 1=x$) et l'opposé de $x$ est $\frac{1}{x}$ (car $x\oplus\frac1x=1$).

## Quelle est la dimension de $\mathbb{C}$ ? {#dimension-c}
La question n'a de sens qu'avec le corps : sur $\mathbb{C}$, tout $z$ est un multiple de $1$ ; sur $\mathbb{R}$, il faut deux coordonnées, $z=a\cdot 1+b\cdot i$. Donc $\dim_{\mathbb{C}}\mathbb{C}=1$, $\dim_{\mathbb{R}}\mathbb{C}=2$ (voir [[bases-dimension]]).
