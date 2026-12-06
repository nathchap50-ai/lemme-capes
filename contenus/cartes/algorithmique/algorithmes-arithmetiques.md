---
notions: [algorithmes-arithmetiques]
origine: lemme
relecture: a-relire
---

## Que donnent `a // b` et `a % b` pour `b > 0` ? {#quotient-reste}
Le quotient et le reste de la division euclidienne de `a` par `b`, avec un reste toujours dans $\llbracket 0, b - 1 \rrbracket$ : `-7 // 3` vaut `-3` et `-7 % 3` vaut `2`.

## Pourquoi suffit-il de tester les diviseurs $d$ tels que $d^2 \leq n$ ? {#racine}
Si $n = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq ab = n$ : un entier $n \geq 2$ non premier a un diviseur $d \geq 2$ avec $d^2 \leq n$.

## L'algorithme d'Euclide {#euclide}
Pour $b \neq 0$, $\mathrm{pgcd}(a, b) = \mathrm{pgcd}(b, r)$ où $r$ est le reste de $a$ par $b$ ; et $\mathrm{pgcd}(a, 0) = a$. En Python : `while b != 0: a, b = b, a % b`, puis `return a`.

## Pourquoi l'algorithme d'Euclide s'arrête-t-il et donne-t-il le bon résultat ? {#euclide-preuve}
Variant : $b$, entier naturel qui décroît strictement (le reste est inférieur au diviseur). Invariant : le PGCD du couple courant est celui du couple de départ.

## Que se passe-t-il avec `while d * d < n` dans un test de primalité ? {#borne-stricte}
Le diviseur $d = p$ de $n = p^2$ n'est jamais testé : la fonction déclare premiers 4, 9, 25, 49… (les carrés de nombres premiers, et eux seuls parmi les entiers composés).

## Pourquoi `d * d <= n` plutôt que `d <= n ** 0.5` ? {#flottants}
`n ** 0.5` est un flottant, qui peut être arrondi sous la vraie racine pour de grands entiers ; `d * d <= n` est un calcul exact sur les entiers.
