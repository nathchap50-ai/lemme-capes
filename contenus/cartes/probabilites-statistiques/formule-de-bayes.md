---
notions: [formule-de-bayes]
origine: lemme
relecture: a-relire
---

## Énonce la formule de Bayes (forme simple) {#simple}
Si $P(A)>0$ et $P(B)>0$ : $P_B(A)=\dfrac{P(A)\,P_A(B)}{P(B)}$.

## Énonce la formule de Bayes avec un système complet {#generale}
Si $(A_1,\dots,A_n)$ est un système complet avec $P(A_i)>0$ et $P(B)>0$ : $P_B(A_j)=\dfrac{P(A_j)P_{A_j}(B)}{\sum_{i=1}^nP(A_i)P_{A_i}(B)}$.

## À quoi sert la formule de Bayes ? {#usage}
À « remonter » le conditionnement : passer de $P_A(B)$ (cause vers effet, souvent donnée) à $P_B(A)$ (effet vers cause, souvent cherchée).

## Dépistage : prévalence $1\,\%$, sensibilité $99\,\%$, faux positifs $2\,\%$. $P_T(M)$ ? {#depistage}
$P_T(M)=\dfrac{0{,}01\times 0{,}99}{0{,}01\times 0{,}99+0{,}99\times 0{,}02}=\dfrac13$. Les faux positifs, tirés d'une population saine nombreuse, sont deux fois plus nombreux que les vrais positifs.

## Qu'est-ce que l'oubli du taux de base ? {#taux-de-base}
Juger $P_B(A)$ à partir du seul $P_A(B)$ en négligeant $P(A)$ : si $A$ est rare, $P_B(A)$ peut rester faible même quand $P_A(B)$ est proche de $1$.
