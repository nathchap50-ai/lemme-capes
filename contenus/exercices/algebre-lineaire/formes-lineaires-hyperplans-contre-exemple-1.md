---
id: formes-lineaires-hyperplans-contre-exemple-1
type: contre-exemple
titre: "Une forme duale qui change avec la base"
notions: [formes-lineaires-hyperplans]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [base-duale-locale, forme-injective]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Trouve deux bases $\mathcal{B}=(e_1,e_2)$ et $\mathcal{B}'=(e_1,e_2')$ de $\mathbb{R}^2$, de même premier vecteur, dont les premières formes duales sont différentes.
2. Trouve une forme linéaire non nulle sur $\mathbb{R}^2$ qui n'est pas injective.

## Indices
1. Garde $e_1=(1,0)$ et change seulement le second vecteur.
2. Décompose $(x,y)$ dans la nouvelle base.

## Étape clé
$e_1^*(x)$ est la première coordonnée de $x$, et cette coordonnée dépend de tous les vecteurs de la base.

## Corrigé
**1.** $\mathcal{B}$ base canonique : $e_1^*(x,y)=x$. $\mathcal{B}'=((1,0),(2,1))$ : $(x,y)=(x-2y)(1,0)+y(2,1)$, donc la première forme duale est $(x,y)\mapsto x-2y$. Elles diffèrent en $(0,1)$ : $0$ contre $-2$.

**2.** $\varphi(x,y)=x+y$ : $\varphi(1,-1)=0=\varphi(0,0)$. Son noyau est la droite $\operatorname{Vect}(1,-1)$.

## Erreurs fréquentes
- Noter $e_1^*$ comme si cette forme était attachée au seul vecteur $e_1$.
