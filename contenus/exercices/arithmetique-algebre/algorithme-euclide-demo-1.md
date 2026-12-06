---
id: algorithme-euclide-demo-1
type: demonstration
titre: "Deux termes consécutifs de Fibonacci"
notions: [algorithme-euclide]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On définit la suite de Fibonacci par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour $n \in \mathbb{N}$. Montre que pour tout $n \in \mathbb{N}$, $\operatorname{pgcd}(F_{n+1}, F_n) = 1$.

## Indices
1. Pour tous $a, b, k \in \mathbb{Z}$, $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, a - kb)$.
2. Applique-le à $a = F_{n+2}$, $b = F_{n+1}$, $k = 1$.
3. Conclus par récurrence.

## Étape clé
L'invariant de l'algorithme d'Euclide : retirer à un nombre un multiple de l'autre ne change pas le PGCD, même sans faire une vraie division euclidienne.

## Corrigé
**Lemme.** Pour $a, b, k \in \mathbb{Z}$, les couples $(a, b)$ et $(b, a - kb)$ ont les mêmes diviseurs communs : si $c \mid a$ et $c \mid b$, alors $c \mid a - kb$ ; si $c \mid b$ et $c \mid a - kb$, alors $c \mid (a - kb) + kb = a$. Donc $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, a - kb)$.

**Récurrence.** Notons $\mathcal{P}(n)$ : « $\operatorname{pgcd}(F_{n+1}, F_n) = 1$ ».
- $\mathcal{P}(0)$ : $\operatorname{pgcd}(F_1, F_0) = \operatorname{pgcd}(1, 0) = 1$.
- Si $\mathcal{P}(n)$ est vraie, le lemme avec $k = 1$ donne
$$
\operatorname{pgcd}(F_{n+2}, F_{n+1}) = \operatorname{pgcd}(F_{n+1}, F_{n+2} - F_{n+1}) = \operatorname{pgcd}(F_{n+1}, F_n) = 1.
$$

Donc $\mathcal{P}(n)$ est vraie pour tout $n \in \mathbb{N}$.

**Remarque.** Pour $n \geq 2$, on a $F_{n+2} = 1 \times F_{n+1} + F_n$ avec $0 \leq F_n < F_{n+1}$ : c'est une vraie division euclidienne de quotient $1$. L'algorithme appliqué à deux termes consécutifs avance donc d'un seul cran à chaque étape, ce qui en fait le pire cas (théorème de Lamé).

## Erreurs fréquentes
- Initialiser la récurrence avec un cas qui n'est pas $n = 0$ sans vérifier les cas précédents.
