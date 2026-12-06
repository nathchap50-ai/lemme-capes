---
id: theoreme-dalembert-gauss-demo-1
type: demonstration
titre: "De l'existence d'une racine à la forme scindée"
notions: [theoreme-dalembert-gauss]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On admet le théorème de d'Alembert-Gauss sous la forme : tout polynôme non constant de $\mathbb{C}[X]$ a une racine. Montre par récurrence sur $n \geq 1$ que tout $P \in \mathbb{C}[X]$ de degré $n$ s'écrit $P = a_n \prod_{i=1}^{n} (X - x_i)$, où $a_n$ est le coefficient dominant et $x_1, \dots, x_n \in \mathbb{C}$.

## Indices
1. Pour $n = 1$, $P = a_1 X + a_0$.
2. Pour l'hérédité, prends une racine $x_1$ de $P$ et divise $P$ par $X - x_1$.
3. Quel est le degré, et le coefficient dominant, du quotient ?

## Étape clé
$P(x_1) = 0$ donne $P = (X - x_1)Q$ avec $\deg Q = n - 1$ et le même coefficient dominant.

## Corrigé
**Initialisation** ($n = 1$) : $P = a_1 X + a_0 = a_1(X - x_1)$ avec $x_1 = -a_0/a_1$.

**Hérédité.** Soit $n \geq 1$ et supposons le résultat vrai au degré $n$. Soit $P$ de degré $n + 1$, de coefficient dominant $a_{n+1}$. $P$ est non constant, il a une racine $x_1 \in \mathbb{C}$, donc $P = (X - x_1)Q$ (le reste de la division par $X - x_1$ est $P(x_1) = 0$). On a $\deg Q = n \geq 1$ et le coefficient dominant de $Q$ est $a_{n+1}$. Par hypothèse de récurrence, $Q = a_{n+1} \prod_{i=2}^{n+1} (X - x_i)$, d'où $P = a_{n+1} \prod_{i=1}^{n+1} (X - x_i)$.

Conséquence : $P$ a exactement $n$ racines comptées avec multiplicité.
