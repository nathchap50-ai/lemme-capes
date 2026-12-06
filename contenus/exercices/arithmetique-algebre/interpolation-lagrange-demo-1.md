---
id: interpolation-lagrange-demo-1
type: demonstration
titre: "La base de Lagrange"
notions: [interpolation-lagrange]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $x_0, \dots, x_n \in \mathbb{R}$ deux à deux distincts et $L_0, \dots, L_n$ les polynômes de Lagrange associés.
1. Montre que $(L_0, \dots, L_n)$ est une base de $\mathbb{R}_n[X]$.
2. Montre que pour tout $P \in \mathbb{R}_n[X]$, $P = \sum_{i=0}^{n} P(x_i) L_i$.

## Indices
1. Évalue en $x_j$ une combinaison $\sum \lambda_i L_i$ nulle.
2. La famille a $n + 1$ éléments et $\dim \mathbb{R}_n[X] = n + 1$.
3. Pour la question 2, compare les valeurs des deux membres en chaque $x_j$.

## Étape clé
$L_i(x_j) = \delta_{ij}$ : évaluer en $x_j$ isole le coefficient de $L_j$.

## Corrigé
1. Chaque $L_i$ est de degré $n$, donc dans $\mathbb{R}_n[X]$. Si $\sum_i \lambda_i L_i = 0$, en évaluant en $x_j$ : $\sum_i \lambda_i L_i(x_j) = \lambda_j = 0$. La famille est libre, de cardinal $n + 1 = \dim \mathbb{R}_n[X]$ : c'est une base.

2. Soit $P \in \mathbb{R}_n[X]$ et $Q = \sum_i P(x_i) L_i$. Pour tout $j$, $Q(x_j) = P(x_j)$. Le polynôme $P - Q$, de degré au plus $n$, a $n + 1$ racines distinctes : il est nul. Donc $P = Q$ ; les coordonnées de $P$ dans la base de Lagrange sont ses valeurs aux points $x_i$.
