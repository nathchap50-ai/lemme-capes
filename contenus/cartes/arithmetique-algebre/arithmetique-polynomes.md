---
notions: [arithmetique-polynomes]
origine: lemme
relecture: a-relire
---

## Définis le PGCD de deux polynômes $A, B$ non tous deux nuls {#pgcd}
L'unique polynôme **unitaire** $D$ tel que $A\mathbb{K}[X] + B\mathbb{K}[X] = D\mathbb{K}[X]$ ; ses diviseurs sont exactement les diviseurs communs de $A$ et $B$.

## Comment calcule-t-on ce PGCD ? {#euclide}
Par l'algorithme d'Euclide (divisions euclidiennes successives) ; on rend unitaire le dernier reste non nul.

## Bézout et Gauss dans $\mathbb{K}[X]$ {#bezout-gauss}
Bézout : $A, B$ premiers entre eux $\iff$ il existe $U, V$ avec $AU + BV = 1$. Gauss : si $A \mid BC$ et $\operatorname{pgcd}(A, B) = 1$, alors $A \mid C$.

## Critère « premiers entre eux » par les racines {#racines}
Sur $\mathbb{C}$ : $A$ et $B$ sont premiers entre eux si et seulement s'ils n'ont aucune racine complexe commune. Avec les seules racines réelles, c'est faux : $X^2 + 1$ et $X(X^2 + 1)$.

## Définis un polynôme irréductible {#irreductible}
Non constant, et ses seuls diviseurs sont les constantes non nulles et ses multiples $\lambda P$, $\lambda \neq 0$.

## Un polynôme réel sans racine réelle est-il irréductible ? {#sans-racine}
Pas forcément : $X^4 + 1 = (X^2 + \sqrt2 X + 1)(X^2 - \sqrt2 X + 1)$. C'est vrai en degré $2$ ou $3$.
