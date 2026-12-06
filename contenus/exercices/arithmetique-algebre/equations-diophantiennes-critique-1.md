---
id: equations-diophantiennes-critique-1
type: critique
titre: "Gauss sans simplifier"
notions: [equations-diophantiennes, lemme-de-gauss]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [gauss-sans-premiers-entre-eux, diophantienne-sans-diviser-par-d]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout $4x + 6y = 10$ dans $\mathbb{Z}^2$. Trouve la ligne fautive, une solution qu'il a oubliée, et l'ensemble correct des solutions.

## Raisonnement
1. $\operatorname{pgcd}(4, 6) = 2$ divise $10$, donc l'équation a des solutions.
2. $(1, 1)$ est une solution particulière.
3. Si $(x, y)$ est solution, $4(x - 1) = -6(y - 1)$.
4. Donc $6$ divise $4(x - 1)$ et, par le lemme de Gauss, $6$ divise $x - 1$.
5. Les solutions sont les couples $(1 + 6k,\ 1 - 4k)$, $k \in \mathbb{Z}$.

## Indices
1. Le couple $(4, -1)$ est-il solution ? Est-il dans la famille de la ligne 5 ?
2. Quelle est l'hypothèse du lemme de Gauss ?
3. Simplifie l'équation de la ligne 3 par $2$.

## Étape clé
Diviser par $\operatorname{pgcd}(4, 6) = 2$ pour obtenir des coefficients premiers entre eux avant d'appliquer Gauss.

## Corrigé
$(4, -1)$ est solution ($16 - 6 = 10$) mais $4 - 1 = 3$ n'est pas multiple de $6$ : il manque des solutions.

**La ligne 4 est fausse** : le lemme de Gauss exige $\operatorname{pgcd}(6, 4) = 1$, or ce PGCD vaut $2$.

**Correction.** La ligne 3 équivaut à $2(x - 1) = -3(y - 1)$. Alors $3 \mid 2(x - 1)$ et $\operatorname{pgcd}(3, 2) = 1$, donc $3 \mid x - 1$ : $x = 1 + 3k$, puis $y = 1 - 2k$. Réciproquement, $4(1 + 3k) + 6(1 - 2k) = 10$. Les solutions sont les $(1 + 3k,\ 1 - 2k)$, $k \in \mathbb{Z}$ ; $(4, -1)$ correspond à $k = 1$.
