---
id: arithmetique-polynomes-vf-1
type: vrai-faux
titre: "Pas de racine réelle commune"
notions: [arithmetique-polynomes]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [racines-communes-sur-r]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : deux polynômes de $\mathbb{R}[X]$ qui n'ont aucune racine réelle commune sont premiers entre eux.

## Indices
1. Pense à un facteur commun sans racine réelle.
2. Essaie $A = X^2 + 1$ et $B = X(X^2 + 1)$.

## Étape clé
Le critère par les racines communes vaut avec les racines **complexes**.

## Corrigé
**Faux.** $A = X^2 + 1$ et $B = X(X^2 + 1)$ n'ont aucune racine réelle commune ($A$ n'en a aucune), mais $A$ divise $B$ : $\operatorname{pgcd}(A, B) = X^2 + 1 \neq 1$.

Version juste : $A$ et $B$ sont premiers entre eux si et seulement s'ils n'ont aucune racine **complexe** commune ; ici $i$ et $-i$ sont racines communes.
