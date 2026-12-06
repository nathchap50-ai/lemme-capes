---
id: theoreme-bezout-demo-1
type: demonstration
titre: "Une fraction toujours irréductible"
notions: [theoreme-bezout]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tout $n \in \mathbb{Z}$, la fraction $\dfrac{21n + 4}{14n + 3}$ est irréductible.

## Indices
1. Une fraction $\frac{p}{q}$ est irréductible si $\operatorname{pgcd}(p, q) = 1$.
2. Cherche des entiers $u, v$ indépendants de $n$ qui éliminent $n$ dans $u(21n + 4) + v(14n + 3)$.
3. $21$ et $14$ ont pour PPCM $42$.

## Étape clé
Trouver la combinaison $3(14n + 3) - 2(21n + 4) = 1$, qui vaut pour tout $n$.

## Corrigé
Pour tout $n \in \mathbb{Z}$ :
$$
3(14n + 3) - 2(21n + 4) = 42n + 9 - 42n - 8 = 1.
$$
On a donc une relation $(21n + 4)u + (14n + 3)v = 1$ avec $u = -2$ et $v = 3$. Par le théorème de Bézout, $21n + 4$ et $14n + 3$ sont premiers entre eux. De plus $14n + 3 \neq 0$ (c'est un entier impair). La fraction est irréductible.

## Erreurs fréquentes
- Choisir des coefficients qui dépendent de $n$ sans s'en rendre compte : ils sont permis, mais ici des constantes suffisent.
