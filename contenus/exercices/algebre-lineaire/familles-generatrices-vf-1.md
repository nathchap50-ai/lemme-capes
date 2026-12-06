---
id: familles-generatrices-vf-1
type: vrai-faux
titre: "Sommes deux à deux d'une famille génératrice"
notions: [familles-generatrices]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ un $\mathbb{R}$-espace vectoriel. Vrai ou faux : si $(x_1,x_2,x_3)$ engendre $E$, alors $(x_1+x_2,\ x_2+x_3,\ x_3+x_1)$ engendre aussi $E$.

## Indices
1. Il suffit de montrer que $x_1$, $x_2$ et $x_3$ sont dans $\operatorname{Vect}(x_1+x_2,x_2+x_3,x_3+x_1)$.
2. Additionne les trois vecteurs de la nouvelle famille.

## Étape clé
La somme des trois vecteurs vaut $2(x_1+x_2+x_3)$ ; on divise par $2$, ce qui est permis dans $\mathbb{R}$.

## Corrigé
**Vrai.** Notons $y_1=x_1+x_2$, $y_2=x_2+x_3$, $y_3=x_3+x_1$ et $G=\operatorname{Vect}(y_1,y_2,y_3)$. On a $y_1+y_2+y_3=2(x_1+x_2+x_3)$, donc
$$
x_1=\tfrac12(y_1+y_2+y_3)-y_2,\qquad x_2=\tfrac12(y_1+y_2+y_3)-y_3,\qquad x_3=\tfrac12(y_1+y_2+y_3)-y_1.
$$
Ainsi $x_1,x_2,x_3\in G$, d'où $E=\operatorname{Vect}(x_1,x_2,x_3)\subset G$ ($G$ est un sous-espace contenant les $x_k$). Comme $G\subset E$, on a $G=E$.

## Erreurs fréquentes
- Montrer seulement que les $y_k$ sont dans $E$ : cela donne l'inclusion inutile $G\subset E$.
- Croire, par analogie avec $(u-v,v-w,w-u)$, que la nouvelle famille perd forcément un vecteur : c'est la différence, pas la somme, qui donne une relation $y_1+y_2+y_3=0$.
