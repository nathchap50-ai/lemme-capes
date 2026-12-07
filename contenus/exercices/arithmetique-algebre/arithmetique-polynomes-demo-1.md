---
id: arithmetique-polynomes-demo-1
type: demonstration
titre: "PGCD de Xⁿ − 1 et Xᵐ − 1"
notions: [racines-multiplicite, arithmetique-polynomes, groupe-racines-unite]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n, m \in \mathbb{N}^*$ et $d = \operatorname{pgcd}(n, m)$. Montre que $\operatorname{pgcd}(X^n - 1, X^m - 1) = X^d - 1$. On admettra que le PGCD calculé dans $\mathbb{C}[X]$ est le même que dans $\mathbb{R}[X]$ (l'algorithme d'Euclide ne fait intervenir que des coefficients réels).

## Indices
1. Les racines de $X^n - 1$ sont les $n$ éléments distincts de $\mathbb{U}_n$ : elles sont simples.
2. Montre que $z^n = 1$ et $z^m = 1$ équivaut à $z^d = 1$ (utilise $d = nu + mv$).
3. Dans $\mathbb{C}[X]$, le PGCD de deux polynômes scindés à racines simples est le produit des $X - z$ pour les racines communes.

## Étape clé
Montrer que les racines communes sont exactement les éléments de $\mathbb{U}_d$, grâce à une relation de Bézout sur les exposants.

## Corrigé
**Racines communes.** Par Bézout, $d = nu + mv$ avec $u, v \in \mathbb{Z}$. Si $z^n = z^m = 1$ (donc $z \neq 0$), alors $z^d = (z^n)^u (z^m)^v = 1$. Réciproquement, si $z^d = 1$, comme $d \mid n$ et $d \mid m$, $z^n = z^m = 1$. Les racines communes sont donc les éléments de $\mathbb{U}_d$.

**PGCD.** $X^n - 1 = \prod_{z \in \mathbb{U}_n} (X - z)$ et $X^m - 1 = \prod_{z \in \mathbb{U}_m} (X - z)$, avec des racines simples. Un diviseur unitaire commun $D$ est scindé sur $\mathbb{C}$, à racines simples, et ses racines sont des racines communes : $D$ divise $\prod_{z \in \mathbb{U}_d} (X - z) = X^d - 1$. Et $X^d - 1$ est lui-même un diviseur commun (ses racines, simples, sont racines des deux polynômes). Le plus grand diviseur commun unitaire, au sens de la divisibilité, est donc $X^d - 1$.

Exemple : $\operatorname{pgcd}(X^5 - 1, X^3 - 1) = X - 1$ et $\operatorname{pgcd}(X^6 - 1, X^4 - 1) = X^2 - 1$.
