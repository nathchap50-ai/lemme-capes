---
id: divisibilite-division-euclidienne-vf-1
type: vrai-faux
titre: "Une inégalité large pour le reste"
notions: [divisibilite-division-euclidienne]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Vrai ou faux : si $a = bq + r$ avec $q, r \in \mathbb{Z}$ et $0 \leq r \leq b$, alors $r$ est le reste de la division euclidienne de $a$ par $b$.

## Indices
1. Compare la condition $0 \leq r \leq b$ à celle du théorème.
2. Que se passe-t-il si $r = b$ ?
3. Essaie $a = 10$ et $b = 5$.

## Étape clé
L'inégalité du reste est **stricte** : $0 \leq r < b$. Avec $r \leq b$, l'unicité tombe.

## Corrigé
**Faux.** Avec $a = 10$ et $b = 5$, on a $10 = 5 \times 1 + 5$, avec $q = 1$, $r = 5$ et $0 \leq 5 \leq 5$. Pourtant le reste de la division euclidienne de $10$ par $5$ est $0$ ($10 = 5 \times 2 + 0$).

En général, si $r = b$, on peut écrire $a = b(q + 1) + 0$ : deux écritures vérifient la condition large, et seule celle avec $0 \leq r < b$ est la division euclidienne.
