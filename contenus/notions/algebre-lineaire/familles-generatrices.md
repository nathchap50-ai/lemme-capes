---
id: familles-generatrices
titre: "Combinaisons linéaires et familles génératrices"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[sous-espaces-vectoriels]]"]
ouvre_sur: ["[[familles-libres]]"]
voir_aussi: []
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel et $(x_1,\dots,x_n)$ une famille finie de vecteurs de $E$. Une **combinaison linéaire** de cette famille est un vecteur $\sum_{k=1}^{n}\lambda_k x_k$ avec $\lambda_1,\dots,\lambda_n\in\mathbb{K}$. Pour une famille quelconque $(x_i)_{i\in I}$, on ne considère que des combinaisons d'un nombre fini de ses vecteurs.

L'ensemble des combinaisons linéaires est le sous-espace engendré $\operatorname{Vect}(x_1,\dots,x_n)$ : c'est le plus petit [[sous-espaces-vectoriels|sous-espace]] de $E$ contenant $x_1,\dots,x_n$.

La famille est **génératrice** de $E$ si $\operatorname{Vect}(x_1,\dots,x_n)=E$, c'est-à-dire si tout vecteur de $E$ est combinaison linéaire des $x_k$ (sans exiger l'unicité de l'écriture).

## Énoncé

- Toute famille contenant une famille génératrice est génératrice.
- Si $x_n\in\operatorname{Vect}(x_1,\dots,x_{n-1})$, alors $\operatorname{Vect}(x_1,\dots,x_n)=\operatorname{Vect}(x_1,\dots,x_{n-1})$ : on peut retirer un vecteur combinaison linéaire des autres.
- $\operatorname{Vect}$ ne change pas si l'on remplace $x_i$ par $x_i+\lambda x_j$ ($j\neq i$) ou par $\alpha x_i$ avec $\alpha\neq 0$.
- Si $E$ admet une famille génératrice finie, $E$ est de dimension finie et en admet une base extraite ([[bases-dimension]]).

## Exemples et contre-exemples

- Les fonctions $x\mapsto 1, x, \dots, x^n$ engendrent l'espace des fonctions polynomiales de degré au plus $n$ (à l'étape « Polynômes » : $(1,X,\dots,X^n)$ engendre $\mathbb{K}_n[X]$).
- $\big((1,0),(0,1),(1,1)\big)$ engendre $\mathbb{R}^2$ mais n'est pas libre : $(1,1)=(1,0)+(0,1)$.
- L'espace des fonctions polynomiales réelles n'admet aucune famille génératrice finie : les combinaisons d'une famille finie de fonctions polynomiales ont un degré borné.

## Erreurs classiques

- Montrer seulement que les $x_k$ appartiennent à $E$ : cela prouve $\operatorname{Vect}(x_1,\dots,x_n)\subset E$, pas l'égalité.
- Confondre « génératrice » (existence de l'écriture) et « libre » (unicité de l'écriture) ([[familles-libres]]).
- Écrire $\operatorname{Vect}(u,v)=\operatorname{Vect}(u+v)$ : on perd en général une dimension.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; au lycée, l'idée apparaît avec la décomposition d'un vecteur du plan selon deux vecteurs non colinéaires (leçon 18).
