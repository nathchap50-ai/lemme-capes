---
notions: [formes-lineaires-hyperplans]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Forme linéaire, dual {#definition}
Une forme linéaire sur $E$ est une application linéaire $E\to\mathbb{K}$ ; leur ensemble est le dual $E^*=\mathcal{L}(E,\mathbb{K})$.

## Noyau d'une forme linéaire non nulle en dimension $n$ {#noyau}
Un hyperplan, de dimension $n-1$ : la forme est surjective sur $\mathbb{K}$, et l'on applique le théorème du rang.

## Deux formes non nulles de même noyau {#proportionnelles}
Elles sont proportionnelles : $\psi=\lambda\varphi$ avec $\lambda\neq 0$. Une équation d'hyperplan est donc unique à un facteur non nul près.

## Base duale de $(e_1,\dots,e_n)$ {#base-duale}
$(e_1^*,\dots,e_n^*)$ avec $e_i^*(e_j)=\delta_{ij}$ ; $e_i^*(x)$ est la $i$-ième coordonnée de $x$. Elle dépend de toute la base.

## Hyperplan et plan {#hyperplan-plan}
Un hyperplan de $\mathbb{R}^n$ est de dimension $n-1$ : une droite si $n=2$, un plan si $n=3$, de dimension $3$ si $n=4$.

## Supplémentaire d'un hyperplan {#supplementaire}
Si $H=\operatorname{Ker}\varphi$ et $\varphi(u)\neq 0$, alors $E=H\oplus\operatorname{Vect}(u)$ : $x=\Big(x-\frac{\varphi(x)}{\varphi(u)}u\Big)+\frac{\varphi(x)}{\varphi(u)}u$.
