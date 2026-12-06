---
notions: [noyau-image]
origine: lemme
relecture: a-relire
---

## Définitions du noyau et de l'image de $f\in\mathcal{L}(E,F)$ {#definitions}
$\operatorname{Ker} f=\{x\in E,\ f(x)=0_F\}$, sous-espace de $E$ ; $\operatorname{Im} f=f(E)=\{f(x),\ x\in E\}$, sous-espace de $F$.

## Critère d'injectivité {#injectivite}
$f$ est injective si et seulement si $\operatorname{Ker} f=\{0_E\}$, car $f(x)=f(y)\iff x-y\in\operatorname{Ker} f$.

## Comment obtenir une famille génératrice de $\operatorname{Im} f$ ? {#image-base}
Si $(e_1,\dots,e_n)$ engendre $E$, alors $\operatorname{Im} f=\operatorname{Vect}\big(f(e_1),\dots,f(e_n)\big)$. Pour une matrice : l'image est engendrée par les colonnes.

## Image d'une famille libre, d'une famille génératrice {#familles}
Si $f$ est injective, l'image d'une famille libre est libre. Si $f$ est surjective, l'image d'une famille génératrice de $E$ engendre $F$.

## Que signifie $g\circ f=0$ ? {#composee-nulle}
$\operatorname{Im} f\subset\operatorname{Ker} g$. En particulier $f^2=0\iff\operatorname{Im} f\subset\operatorname{Ker} f$.

## Inclusions pour les itérés de $f\in\mathcal{L}(E)$ {#iteres}
$\operatorname{Ker} f\subset\operatorname{Ker} f^2$ et $\operatorname{Im} f^2\subset\operatorname{Im} f$.
