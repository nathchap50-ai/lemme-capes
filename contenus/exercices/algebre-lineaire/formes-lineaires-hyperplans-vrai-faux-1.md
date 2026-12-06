---
id: formes-lineaires-hyperplans-vrai-faux-1
type: vrai-faux
titre: "Intersection de deux hyperplans de R⁴"
notions: [formes-lineaires-hyperplans]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [hyperplan-plan]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : deux hyperplans distincts de $\mathbb{R}^4$ ont pour intersection un sous-espace de dimension $2$.

## Indices
1. Quelle est la dimension d'un hyperplan de $\mathbb{R}^4$ ?
2. Montre que $H_1+H_2=\mathbb{R}^4$, puis applique la formule de Grassmann.

## Étape clé
$H_1+H_2$ contient strictement $H_1$, donc est de dimension $4$.

## Corrigé
**Vrai.** $\dim H_1=\dim H_2=3$. Comme $H_1\neq H_2$ et qu'ils ont même dimension, $H_2\not\subset H_1$ ; donc $H_1\subsetneq H_1+H_2$ et $3<\dim(H_1+H_2)\leq 4$, d'où $H_1+H_2=\mathbb{R}^4$. La formule de Grassmann donne
$$
\dim(H_1\cap H_2)=3+3-4=2.
$$
**Exemple.** $\{x_1=0\}\cap\{x_2=0\}=\{(0,0,x_3,x_4)\}$, de dimension $2$.

## Erreurs fréquentes
- Raisonner comme dans $\mathbb{R}^3$, où deux plans distincts se coupent selon une droite : un hyperplan de $\mathbb{R}^4$ est de dimension $3$.
