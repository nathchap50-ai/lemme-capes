---
id: arithmetique-polynomes-calcul-1
type: calcul
titre: "Euclide et Bézout pour X⁵ − 1 et X³ − 1"
notions: [arithmetique-polynomes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [pgcd-polynome-non-unitaire]
reponse: 'X - 1 = (X^3 + 1)(X^3 - 1) - X(X^5 - 1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A = X^5 - 1$ et $B = X^3 - 1$. Calcule $\operatorname{pgcd}(A, B)$ par l'algorithme d'Euclide, puis trouve $U, V \in \mathbb{R}[X]$ tels que $AU + BV = \operatorname{pgcd}(A, B)$.

## Indices
1. $X^5 - 1 = X^2(X^3 - 1) + X^2 - 1$.
2. Divise ensuite $X^3 - 1$ par $X^2 - 1$.
3. Remonte les divisions comme dans $\mathbb{Z}$.

## Étape clé
La remontée : $X - 1 = B - X(X^2 - 1)$ et $X^2 - 1 = A - X^2 B$.

## Corrigé
$$
X^5 - 1 = X^2(X^3 - 1) + (X^2 - 1), \quad X^3 - 1 = X(X^2 - 1) + (X - 1), \quad X^2 - 1 = (X + 1)(X - 1) + 0.
$$
Le dernier reste non nul est $X - 1$, déjà unitaire : $\operatorname{pgcd}(A, B) = X - 1$.

Remontée :
$$
X - 1 = B - X(X^2 - 1) = B - X(A - X^2 B) = (1 + X^3)B - XA.
$$
Donc $U = -X$ et $V = X^3 + 1$. Contrôle : $(X^3 + 1)(X^3 - 1) - X(X^5 - 1) = X^6 - 1 - X^6 + X = X - 1$.
