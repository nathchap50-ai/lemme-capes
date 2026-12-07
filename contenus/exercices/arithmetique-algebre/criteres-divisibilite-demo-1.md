---
id: criteres-divisibilite-demo-1
type: demonstration
titre: "Démontrer le critère de divisibilité par 11"
notions: [criteres-divisibilite]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \in \mathbb{N}$ d'écriture décimale $n = \sum_{k=0}^{p} a_k 10^k$, avec $a_k \in \llbracket 0, 9 \rrbracket$.
1. Montre que pour tout $k \in \mathbb{N}$, $11$ divise $10^k - (-1)^k$.
2. En déduire que $n$ et la somme alternée $\sum_{k=0}^{p} (-1)^k a_k$ ont le même reste dans la division par $11$, puis un critère de divisibilité par $11$.

## Indices
1. Factorise $x^k - y^k$ par $x - y$, avec $x = 10$ et $y = -1$.
2. Écris $n - \sum (-1)^k a_k$ comme une combinaison des $10^k - (-1)^k$.

## Étape clé
$10 - (-1) = 11$ divise $10^k - (-1)^k$ : c'est la factorisation de $x^k - y^k$.

## Corrigé
1. Pour $k = 0$, $10^0 - (-1)^0 = 0$ est multiple de $11$. Pour $k \geq 1$,
$$
10^k - (-1)^k = \bigl(10 - (-1)\bigr)\sum_{j=0}^{k-1} 10^{k-1-j}(-1)^j = 11 \sum_{j=0}^{k-1} 10^{k-1-j}(-1)^j,
$$
et la somme est un entier.
2. On a
$$
n - \sum_{k=0}^{p} (-1)^k a_k = \sum_{k=0}^{p} a_k \bigl(10^k - (-1)^k\bigr),
$$
combinaison à coefficients entiers de multiples de $11$, donc multiple de $11$ : $n \equiv \sum (-1)^k a_k \pmod{11}$, et les deux nombres ont le même reste dans la division par $11$.

**Critère.** $11 \mid n$ si et seulement si $11$ divise la somme alternée $a_0 - a_1 + a_2 - \cdots$ (si $11$ divise la différence de deux entiers, il divise l'un si et seulement s'il divise l'autre).

Exemple : $918\,082$ : $2 - 8 + 0 - 8 + 1 - 9 = -22$, multiple de $11$ ; en effet $918\,082 = 11 \times 83\,462$.

Avec le vocabulaire des [[congruences]] (étape ultérieure) : $10 \equiv -1 \pmod{11}$, donc $10^k \equiv (-1)^k$, et la preuve tient en une ligne.

## Erreurs fréquentes
- Commencer la somme alternée par le chiffre de gauche : quand le nombre de chiffres est pair, on obtient l'opposé, ce qui ne gêne pas pour tester la divisibilité mais donne un reste faux.
- Oublier le cas $k = 0$ dans la question 1.
