---
id: theoreme-chinois-calcul-1
type: calcul
titre: "Le problème de Sunzi"
notions: [theoreme-chinois]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'x \equiv 23 \pmod{105}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un nombre d'objets laisse un reste de $2$ quand on les compte par $3$, un reste de $3$ quand on les compte par $5$, et un reste de $2$ quand on les compte par $7$. Détermine tous les entiers $x$ qui vérifient ces trois conditions.

## Indices
1. $3$, $5$ et $7$ sont premiers entre eux deux à deux : il y a une unique classe de solutions modulo $105$.
2. Commence par les deux conditions modulo $3$ et $7$ : elles disent que $x - 2$ est multiple de $3$ et de $7$.
3. Cherche ensuite $x = 2 + 21k$ avec $x \equiv 3 \pmod 5$.

## Étape clé
Remarquer que $x \equiv 2 \pmod 3$ et $x \equiv 2 \pmod 7$ se regroupent en $x \equiv 2 \pmod{21}$.

## Corrigé
Les conditions sont $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$.

$3 \mid x - 2$ et $7 \mid x - 2$, avec $\operatorname{pgcd}(3, 7) = 1$, équivaut à $21 \mid x - 2$ : $x = 2 + 21k$, $k \in \mathbb{Z}$.

Il reste $2 + 21k \equiv 3 \pmod 5$, soit $21k \equiv 1$, soit $k \equiv 1 \pmod 5$ (car $21 \equiv 1$). Donc $k = 1 + 5j$ et $x = 2 + 21 + 105j = 23 + 105j$.

Réciproquement, $23 = 3 \times 7 + 2 = 5 \times 4 + 3 = 7 \times 3 + 2$, et ajouter un multiple de $105$ ne change aucun des trois restes. Les solutions sont les $x \equiv 23 \pmod{105}$.

## Erreurs fréquentes
- Ne donner que $23$ sans décrire toute la classe.
- Oublier de vérifier la solution dans les trois congruences.
