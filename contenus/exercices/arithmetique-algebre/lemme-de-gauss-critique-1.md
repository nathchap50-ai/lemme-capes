---
id: lemme-de-gauss-critique-1
type: critique
titre: "Gauss avec un mauvais PGCD"
notions: [lemme-de-gauss]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [gauss-sans-premiers-entre-eux]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut montrer : « pour tout $n \in \mathbb{Z}$, si $6$ divise $10n$, alors $6$ divise $n$ ». Trouve la ligne fautive, montre que l'énoncé est faux et donne l'énoncé juste.

## Raisonnement
1. Soit $n \in \mathbb{Z}$ tel que $6 \mid 10n$.
2. $6$ ne divise pas $10$.
3. D'après le lemme de Gauss, $6 \mid n$.

## Indices
1. Quelle est l'hypothèse exacte du lemme de Gauss ?
2. Calcule $\operatorname{pgcd}(6, 10)$.
3. Teste $n = 3$.

## Étape clé
L'hypothèse de Gauss est « $a$ et $b$ premiers entre eux », pas « $a$ ne divise pas $b$ ».

## Corrigé
**La ligne 3 est fausse.** Le lemme de Gauss exige $\operatorname{pgcd}(6, 10) = 1$ ; or ce PGCD vaut $2$. « $6$ ne divise pas $10$ » est une hypothèse beaucoup plus faible.

L'énoncé est d'ailleurs faux : pour $n = 3$, $10n = 30$ est divisible par $6$, mais $6 \nmid 3$.

**Énoncé juste.** On simplifie par le PGCD : $6 \mid 10n \iff 3 \mid 5n$ (en divisant par $2$), et comme $\operatorname{pgcd}(3, 5) = 1$, Gauss donne $3 \mid n$. Réciproquement, si $3 \mid n$, alors $6 \mid 10n$. Donc $6 \mid 10n \iff 3 \mid n$.

## Erreurs fréquentes
- Confondre « $a \nmid b$ » et « $\operatorname{pgcd}(a, b) = 1$ » : les deux coïncident seulement si $a$ est premier.
