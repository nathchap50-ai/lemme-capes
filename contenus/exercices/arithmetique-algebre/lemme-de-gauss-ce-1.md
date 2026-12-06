---
id: lemme-de-gauss-ce-1
type: contre-exemple
titre: "Diviser un produit sans diviser les facteurs"
notions: [lemme-de-gauss, nombres-premiers]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [divise-produit-donc-un-facteur]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Donne trois entiers naturels non nuls $a, b, c$ tels que $a \mid bc$, $a \nmid b$ et $a \nmid c$.
2. Explique pourquoi un tel exemple est impossible si $a$ est premier.

## Indices
1. Prends $a$ produit de deux premiers distincts, et répartis ces deux premiers entre $b$ et $c$.
2. Pour $a$ premier, que vaut $\operatorname{pgcd}(a, b)$ si $a \nmid b$ ?

## Étape clé
Un nombre composé peut « se partager » entre les deux facteurs ; un nombre premier, non.

## Corrigé
1. $a = 6$, $b = 4$, $c = 3$ : $bc = 12 = 2 \times 6$, donc $6 \mid 12$ ; mais $6 \nmid 4$ et $6 \nmid 3$.

2. Si $a = p$ est premier et $p \nmid b$, les diviseurs positifs de $p$ sont $1$ et $p$, et $p$ ne divise pas $b$ : le seul diviseur commun positif est $1$, donc $\operatorname{pgcd}(p, b) = 1$. Le lemme de Gauss donne alors $p \mid c$. On ne peut donc pas avoir à la fois $p \nmid b$ et $p \nmid c$ : c'est le lemme d'Euclide.
