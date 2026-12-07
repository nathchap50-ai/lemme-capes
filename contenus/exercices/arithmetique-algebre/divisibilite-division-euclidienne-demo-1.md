---
id: divisibilite-division-euclidienne-demo-1
type: demonstration
titre: "Trois entiers consécutifs"
notions: [divisibilite-division-euclidienne]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre, à l'aide d'une division euclidienne, que pour tout $n \in \mathbb{Z}$, $3$ divise $n(n + 1)(n + 2)$.
2. Montre de même que $2$ divise $n(n + 1)(n + 2)$.
3. En déduire que $6$ divise $n(n + 1)(n + 2)$ pour tout $n \in \mathbb{Z}$.

## Indices
1. Écris $n = 3q + r$ avec $r \in \{0, 1, 2\}$ et traite les trois cas.
2. Dans chaque cas, un des trois facteurs est un multiple de $3$.
3. Pour la question 3, écris $P = 2k$ : $3$ divise $2k$ et $3k$, donc leur différence.

## Étape clé
Raisonner sur le reste de $n$ : la division euclidienne ramène un énoncé sur tous les entiers à un nombre fini de cas.

## Corrigé
Soit $n \in \mathbb{Z}$ et $P = n(n + 1)(n + 2)$.

1. Division euclidienne de $n$ par $3$ : $n = 3q + r$ avec $q \in \mathbb{Z}$, $r \in \{0, 1, 2\}$.
   - Si $r = 0$, $3 \mid n$.
   - Si $r = 1$, $n + 2 = 3q + 3 = 3(q + 1)$.
   - Si $r = 2$, $n + 1 = 3q + 3 = 3(q + 1)$.
   Dans tous les cas, $3$ divise l'un des facteurs, donc $3 \mid P$.
2. Division par $2$ : $n = 2q + r$ avec $r \in \{0, 1\}$. Si $r = 0$, $2 \mid n$ ; si $r = 1$, $n + 1 = 2(q + 1)$. Donc $2 \mid P$.
3. D'après 2, $P = 2k$ avec $k \in \mathbb{Z}$. D'après 1, $3 \mid 2k$ ; comme $3 \mid 3k$, $3$ divise la différence $3k - 2k = k$. Donc $k = 3m$ et $P = 6m$ : $6 \mid P$.

   (Plus tard, on reconnaîtra le [[lemme-de-gauss]] : $2$ et $3$ sont premiers entre eux. On peut aussi diviser $n$ par $6$ et examiner six cas.)

## Erreurs fréquentes
- Conclure « $2 \mid P$ et $3 \mid P$, donc $6 \mid P$ » sans justification : la même phrase avec $4$ et $6$ serait fausse ($4 \mid 12$, $6 \mid 12$, $24 \nmid 12$).
- Traiter seulement $n \in \mathbb{N}$ alors que l'énoncé porte sur $\mathbb{Z}$ : la division euclidienne vaut pour tout $n \in \mathbb{Z}$.
