---
id: divisibilite-division-euclidienne-calcul-1
type: calcul
titre: "Un diviseur qui dépend de n"
notions: [divisibilite-division-euclidienne]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'n = 5'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les entiers naturels $n$ tels que $n + 2$ divise $3n + 13$.

## Indices
1. Si $n + 2$ divise $3n + 13$, il divise aussi toute combinaison de $3n + 13$ et de $n + 2$.
2. Écris $3n + 13 = 3(n + 2) + 7$.
3. Quels sont les diviseurs positifs de $7$, et lesquels sont de la forme $n + 2$ avec $n \in \mathbb{N}$ ?

## Étape clé
Éliminer $n$ : $n + 2$ divise $3n + 13$ si et seulement s'il divise $(3n + 13) - 3(n + 2) = 7$.

## Corrigé
Soit $n \in \mathbb{N}$. On a $3n + 13 = 3(n + 2) + 7$.

- Si $n + 2 \mid 3n + 13$, comme $n + 2 \mid 3(n + 2)$, alors $n + 2$ divise la différence $7$.
- Réciproquement, si $n + 2 \mid 7$, alors $n + 2$ divise $3(n + 2) + 7 = 3n + 13$.

Donc $n + 2 \mid 3n + 13 \iff n + 2 \mid 7$. Les diviseurs positifs de $7$ sont $1$ et $7$ ; comme $n + 2 \geq 2$, il reste $n + 2 = 7$, soit $n = 5$.

Contrôle : $n + 2 = 7$ et $3 \times 5 + 13 = 28 = 4 \times 7$. L'unique solution est $n = 5$.

## Erreurs fréquentes
- Oublier la réciproque : l'équivalence se justifie dans les deux sens.
- Garder $n + 2 = 1$, qui donne $n = -1 \notin \mathbb{N}$.
