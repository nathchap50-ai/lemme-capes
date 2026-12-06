---
notions: [algorithme-euclide]
origine: lemme
relecture: a-relire
---

## Décris l'algorithme d'Euclide pour $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$ {#algorithme}
$r_0 = a$, $r_1 = b$, puis tant que $r_k \neq 0$, $r_{k+1}$ est le reste de la division de $r_{k-1}$ par $r_k$. Le PGCD est le dernier reste **non nul**.

## Pourquoi l'algorithme s'arrête-t-il ? {#terminaison}
Les restes forment une suite d'entiers **naturels** strictement décroissante tant qu'ils sont non nuls ; une telle suite est finie.

## Quel invariant prouve la correction de l'algorithme ? {#invariant}
$\operatorname{pgcd}(r_{k-1}, r_k) = \operatorname{pgcd}(r_k, r_{k+1})$ à chaque étape ; à la fin, $\operatorname{pgcd}(r_n, 0) = r_n$.

## Écris l'algorithme en Python {#python}
`while b != 0: a, b = b, a % b` puis `return a`.

## Que donne l'algorithme étendu ? {#etendu}
Des entiers $u, v$ tels que $au + bv = \operatorname{pgcd}(a, b)$, en remontant les divisions ou en tenant à jour $r_k = au_k + bv_k$.

## Combien d'étapes au plus ? {#lame}
De l'ordre de $\log b$ (théorème de Lamé) ; le pire cas est celui de deux termes consécutifs de la suite de Fibonacci.
