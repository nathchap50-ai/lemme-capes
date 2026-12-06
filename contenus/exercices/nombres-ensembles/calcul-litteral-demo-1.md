---
id: calcul-litteral-demo-1
type: demonstration
titre: "Quatre entiers consécutifs et un carré"
notions: [calcul-litteral]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [exemples-prouvent-identite]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Calcule $1 \times 2 \times 3 \times 4 + 1$ et $2 \times 3 \times 4 \times 5 + 1$. Que remarques-tu ?
2. Démontre que, pour tout entier $n$, le nombre $n(n + 1)(n + 2)(n + 3) + 1$ est le carré d'un entier, que tu exprimeras en fonction de $n$.

## Indices
1. Les résultats de la question 1 sont $25$ et $121$.
2. Regroupe les facteurs extrêmes d'une part, les facteurs du milieu d'autre part.
3. Pose $m = n^2 + 3n$ : les deux produits s'écrivent avec $m$.

## Étape clé
Le regroupement $n(n + 3) = n^2 + 3n$ et $(n + 1)(n + 2) = n^2 + 3n + 2$, qui fait apparaître une même expression.

## Corrigé
**1.** $1 \times 2 \times 3 \times 4 + 1 = 25 = 5^2$ et $2 \times 3 \times 4 \times 5 + 1 = 121 = 11^2$. On conjecture que le résultat est toujours un carré ; deux exemples ne le prouvent pas.

**2.** Soit $n$ un entier. On a $n(n + 3) = n^2 + 3n$ et $(n + 1)(n + 2) = n^2 + 3n + 2$. En posant $m = n^2 + 3n$ :
$$
n(n + 1)(n + 2)(n + 3) + 1 = m(m + 2) + 1 = m^2 + 2m + 1 = (m + 1)^2 = (n^2 + 3n + 1)^2 .
$$
Comme $n^2 + 3n + 1$ est un entier, le nombre est le carré d'un entier.

**Contrôle** : pour $n = 1$, $n^2 + 3n + 1 = 5$ ; pour $n = 2$, $11$.

## Erreurs fréquentes
- Conclure après quelques exemples.
- Développer entièrement le produit en un polynôme de degré $4$, puis ne pas reconnaître le carré.
- Écrire le résultat sans vérifier sur les exemples de la question 1.
