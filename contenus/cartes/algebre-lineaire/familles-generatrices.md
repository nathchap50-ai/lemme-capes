---
notions: [familles-generatrices]
origine: lemme
relecture: a-relire
---

## Que signifie « $(x_1,\dots,x_n)$ est génératrice de $E$ » ? {#definition}
$\operatorname{Vect}(x_1,\dots,x_n)=E$ : tout vecteur de $E$ s'écrit comme combinaison linéaire des $x_k$, sans exiger l'unicité de l'écriture.

## Peut-on retirer un vecteur d'une famille génératrice ? {#retirer}
Oui si ce vecteur est combinaison linéaire des autres : si $x_n\in\operatorname{Vect}(x_1,\dots,x_{n-1})$, alors $\operatorname{Vect}(x_1,\dots,x_n)=\operatorname{Vect}(x_1,\dots,x_{n-1})$.

## Quelles opérations ne changent pas $\operatorname{Vect}(x_1,\dots,x_n)$ ? {#operations}
Remplacer $x_i$ par $x_i+\lambda x_j$ ($j\neq i$), par $\alpha x_i$ avec $\alpha\neq 0$, ou permuter les vecteurs.

## Pour montrer que $(x_1,\dots,x_n)$ engendre $E$, suffit-il de vérifier que chaque $x_k$ est dans $E$ ? {#appartenance}
Non : cela donne seulement $\operatorname{Vect}(x_1,\dots,x_n)\subset E$. Il faut montrer que tout $x\in E$ est combinaison des $x_k$ (ou conclure par la dimension).

## L'espace des fonctions polynomiales réelles admet-il une famille génératrice finie ? {#kx}
Non : les combinaisons linéaires d'une famille finie de fonctions polynomiales ont un degré majoré par le plus grand des degrés. (Même chose pour $\mathbb{K}[X]$.)

## $\operatorname{Vect}(u,v)$ et $\operatorname{Vect}(u+v,u-v)$ {#u-plus-v}
Ils sont égaux sur $\mathbb{R}$ ou $\mathbb{C}$ : $u=\frac12\big((u+v)+(u-v)\big)$ et $v=\frac12\big((u+v)-(u-v)\big)$.
