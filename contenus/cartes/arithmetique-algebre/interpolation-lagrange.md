---
notions: [interpolation-lagrange]
origine: lemme
relecture: a-relire
---

## Énonce le théorème d'interpolation de Lagrange {#enonce}
Pour $x_0, \dots, x_n$ deux à deux distincts et $y_0, \dots, y_n$ quelconques, il existe un unique $P \in \mathbb{K}_n[X]$ tel que $P(x_i) = y_i$ pour tout $i$.

## Polynômes de Lagrange {#li}
$L_i = \prod_{j \neq i} \dfrac{X - x_j}{x_i - x_j}$, de degré $n$, avec $L_i(x_j) = 1$ si $i = j$ et $0$ sinon. Alors $P = \sum y_i L_i$.

## Pourquoi l'unicité ? {#unicite}
Si $P$ et $Q$ conviennent, $P - Q \in \mathbb{K}_n[X]$ a $n + 1$ racines distinctes, donc est nul.

## Tous les polynômes (sans contrainte de degré) qui vérifient $P(x_i) = y_i$ {#tous}
Les $P_0 + Q \prod_{j=0}^{n} (X - x_j)$, $Q \in \mathbb{K}[X]$, où $P_0$ est le polynôme de Lagrange.

## Lecture en algèbre linéaire {#lineaire}
$P \mapsto (P(x_0), \dots, P(x_n))$ est un isomorphisme de $\mathbb{K}_n[X]$ sur $\mathbb{K}^{n+1}$ ; $(L_0, \dots, L_n)$ en est la base associée.

## Que vaut $\sum_{i=0}^{n} L_i$ ? {#somme}
$1$ : c'est le polynôme d'interpolation de la constante $1$.
