---
notions: [familles-libres]
origine: lemme
relecture: a-relire
---

## Définition d'une famille libre $(x_1,\dots,x_n)$ {#definition}
Pour tous $\lambda_1,\dots,\lambda_n\in\mathbb{K}$, $\sum_{k=1}^{n}\lambda_kx_k=0_E\implies\lambda_1=\dots=\lambda_n=0$.

## Quand deux vecteurs forment-ils une famille liée ? {#deux-vecteurs}
Si et seulement s'ils sont colinéaires : l'un est multiple de l'autre.

## Trois vecteurs deux à deux non colinéaires forment-ils une famille libre ? {#deux-a-deux}
Pas forcément : $(1,0)$, $(0,1)$ et $(1,1)$ sont deux à deux non colinéaires et $(1,1)=(1,0)+(0,1)$.

## Une famille de fonctions polynomiales est-elle libre si leurs degrés sont deux à deux distincts ? {#degres}
Oui, à condition qu'elles soient non nulles. On ordonne par degrés croissants : dans une combinaison nulle, le coefficient du polynôme de plus haut degré est nul, et l'on recommence.

## Ajouter un vecteur à une famille libre {#ajout}
Si $(x_1,\dots,x_n)$ est libre et $x_{n+1}\notin\operatorname{Vect}(x_1,\dots,x_n)$, alors $(x_1,\dots,x_{n+1})$ est libre.

## La famille $(1,i)$ de $\mathbb{C}$ est-elle libre ? {#corps}
Sur $\mathbb{R}$, oui ; sur $\mathbb{C}$, non, car $i\cdot 1+(-1)\cdot i=0$. La liberté dépend du corps.
