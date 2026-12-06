---
id: equations-diophantiennes-calcul-1
type: calcul
titre: "Résoudre 39x − 24y = 15"
notions: [equations-diophantiennes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [diophantienne-sans-diviser-par-d, diophantienne-une-inclusion]
reponse: '(1 + 8k,\ 1 + 13k),\ k \in \mathbb{Z}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{Z}^2$ l'équation $39x - 24y = 15$.

## Indices
1. Calcule $\operatorname{pgcd}(39, 24)$ et simplifie l'équation.
2. Cherche une solution particulière de $13x - 8y = 5$ (des petites valeurs suffisent).
3. Soustrais et applique le lemme de Gauss.

## Étape clé
Simplifier par $\operatorname{pgcd}(39, 24) = 3$ avant d'appliquer Gauss : il faut des coefficients premiers entre eux.

## Corrigé
$\operatorname{pgcd}(39, 24) = 3$ divise $15$ : il y a des solutions, et l'équation équivaut à $13x - 8y = 5$, avec $\operatorname{pgcd}(13, 8) = 1$.

**Solution particulière.** $(x_0, y_0) = (1, 1)$ : $13 - 8 = 5$.

**Toutes les solutions.** Si $13x - 8y = 5$, alors $13(x - 1) = 8(y - 1)$. Donc $8 \mid 13(x - 1)$ et, comme $\operatorname{pgcd}(8, 13) = 1$, $8 \mid x - 1$ : $x = 1 + 8k$. En reportant, $13 \times 8k = 8(y - 1)$, d'où $y = 1 + 13k$.

**Réciproque.** $13(1 + 8k) - 8(1 + 13k) = 13 - 8 + 104k - 104k = 5$.

Les solutions sont les couples $(1 + 8k,\ 1 + 13k)$, $k \in \mathbb{Z}$.

## Erreurs fréquentes
- Écrire $(1 + 24k, 1 + 39k)$ : ce sont des solutions, mais pas toutes.
- Se tromper de signe à cause du $-8y$ : ici $x$ et $y$ augmentent ensemble.
