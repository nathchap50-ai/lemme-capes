---
id: fonction-logarithme-ce-1
type: contre-exemple
titre: "Une primitive de 1/x sur R* qui n'est pas ln|x| + C"
notions: [fonction-logarithme]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [une-constante-sur-reunion-intervalles]
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève affirme : « les primitives de $x \mapsto \frac1x$ sur $\mathbb{R}^*$ sont les fonctions $x \mapsto \ln|x| + C$, $C \in \mathbb{R}$ ».

Donne une fonction $F$ dérivable sur $\mathbb{R}^*$, telle que $F'(x) = \frac1x$ pour tout $x \neq 0$, qui n'est de la forme $x \mapsto \ln|x| + C$ pour **aucune** constante $C$. Vérifie toutes ses propriétés, puis corrige l'énoncé de l'élève.

## Indices
1. Le résultat « dérivée nulle, donc constante » s'applique sur un intervalle. $\mathbb{R}^*$ en est-il un ?
2. Choisis des constantes différentes sur $]-\infty, 0[$ et sur $]0, +\infty[$.

## Étape clé
Voir que $F - \ln|\cdot|$ a une dérivée nulle sur $\mathbb{R}^*$ sans être constante, parce que $\mathbb{R}^*$ est la réunion de deux intervalles disjoints.

## Corrigé
**Contre-exemple.** Soit $F(x) = \ln(-x)$ pour $x < 0$ et $F(x) = \ln x + 1$ pour $x > 0$.

- *Dérivabilité.* Sur $]-\infty, 0[$, $F$ est la composée de $x \mapsto -x$ (à valeurs dans $]0, +\infty[$) et de $\ln$ : elle est dérivable et $F'(x) = \frac{-1}{-x} = \frac1x$. Sur $]0, +\infty[$, $F'(x) = \frac1x$. Les deux intervalles étant ouverts, $F$ est dérivable en tout point de $\mathbb{R}^*$ avec $F'(x) = \frac1x$.
- *Pas de la forme $\ln|x| + C$.* Si l'on avait $F(x) = \ln|x| + C$ pour tout $x \neq 0$, alors en $x = -1$ : $F(-1) = 0$ donne $C = 0$, et en $x = 1$ : $F(1) = 1$ donne $C = 1$. Contradiction.

**Énoncé correct.** Les primitives de $x \mapsto \frac1x$ sur $\mathbb{R}^*$ sont les fonctions
$$
F(x) = \begin{cases} \ln(-x) + C_1 & \text{si } x < 0, \\ \ln x + C_2 & \text{si } x > 0, \end{cases} \qquad (C_1, C_2) \in \mathbb{R}^2 .
$$
En effet, si $F$ en est une, $F - \ln|\cdot|$ a une dérivée nulle sur chacun des **intervalles** $]-\infty, 0[$ et $]0, +\infty[$, donc est constante sur chacun d'eux, avec des constantes a priori différentes.

## Erreurs fréquentes
- Proposer $F(x) = \ln|x| + 1$ : c'est encore de la forme $\ln|x| + C$.
- Proposer une fonction qui n'est pas dérivable sur $\mathbb{R}^*$ (par exemple définie par morceaux avec une coupure en $x = 1$).
- Croire que l'élève a raison parce que « $\ln|x|$ est une primitive » : c'est vrai, mais ce ne sont pas les seules.
