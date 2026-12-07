---
id: types-de-raisonnement-vf-1
type: vrai-faux
titre: "Divisibilité de n(n² + 5) par 3"
notions: [types-de-raisonnement]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), épreuve d'admissibilité 1, vrai-faux n° 15 (réécrit)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
---

## Énoncé
Vrai ou faux : pour tout $n \in \mathbb{N}$, l'entier $n(n^2 + 5)$ est divisible par $3$.

## Indices
1. Teste quelques valeurs : $n = 1, 2, 3$.
2. Raisonne selon le reste de $n$ dans la division par $3$.
3. Autre piste : $n^2 + 5 = (n^2 - 1) + 6$.

## Étape clé
Une disjonction de cas selon le reste de $n$ dans la division par $3$ ($n = 3k$, $3k + 1$ ou $3k + 2$), qui recouvre tous les entiers.

## Corrigé
**Vrai.** Soit $n \in \mathbb{N}$. Par division euclidienne par $3$, $n$ s'écrit $3k$, $3k + 1$ ou $3k + 2$ avec $k \in \mathbb{N}$ : ces trois cas recouvrent tous les entiers.
- Si $n = 3k$, alors $3 \mid n$, donc $3 \mid n(n^2 + 5)$.
- Si $n = 3k + 1$, alors $n^2 + 5 = 9k^2 + 6k + 6 = 3(3k^2 + 2k + 2)$.
- Si $n = 3k + 2$, alors $n^2 + 5 = 9k^2 + 12k + 9 = 3(3k^2 + 4k + 3)$.

Dans tous les cas, $3$ divise $n(n^2 + 5)$.

**Autre preuve.** $n(n^2 + 5) = (n - 1)n(n + 1) + 6n$. Parmi trois entiers consécutifs, l'un est multiple de $3$, et $6n$ est multiple de $3$.

## Erreurs fréquentes
- Se contenter de vérifier quelques valeurs de $n$.
- Découper selon la parité de $n$ : les cas sont complets, mais ils ne disent rien de la divisibilité par $3$.
