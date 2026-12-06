---
id: pgcd-ppcm-calcul-1
type: calcul
titre: "Un PGCD qui dépend de n"
notions: [pgcd-ppcm]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\{1, 5\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \in \mathbb{N}$, on pose $d_n = \operatorname{pgcd}(3n + 4, n + 3)$. Détermine l'ensemble des valeurs prises par $d_n$, et pour quels $n$ chacune est atteinte.

## Indices
1. Utilise $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, a - kb)$ pour tout $k \in \mathbb{Z}$.
2. $3n + 4 = 3(n + 3) - 5$.
3. $d_n$ divise $5$ : il reste à savoir quand $5 \mid n + 3$.

## Étape clé
Éliminer $n$ par une combinaison : $d_n = \operatorname{pgcd}(n + 3, 5)$.

## Corrigé
Comme $3n + 4 = 3(n + 3) - 5$, les couples $(3n + 4, n + 3)$ et $(n + 3, 5)$ ont les mêmes diviseurs communs, donc
$$
d_n = \operatorname{pgcd}(n + 3, 5).
$$
Les diviseurs positifs de $5$ sont $1$ et $5$, donc $d_n \in \{1, 5\}$.

- $d_n = 5$ si et seulement si $5 \mid n + 3$, c'est-à-dire $n \equiv 2 \pmod 5$. Exemple : $n = 2$ donne $\operatorname{pgcd}(10, 5) = 5$.
- $d_n = 1$ sinon. Exemple : $n = 0$ donne $\operatorname{pgcd}(4, 3) = 1$.

L'ensemble des valeurs est $\{1, 5\}$.

## Erreurs fréquentes
- S'arrêter à « $d_n$ divise $5$ » sans montrer que les deux valeurs sont atteintes.
