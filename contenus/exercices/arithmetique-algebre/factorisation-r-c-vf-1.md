---
id: factorisation-r-c-vf-1
type: vrai-faux
titre: "Sans racine réelle, donc de degré pair"
notions: [factorisation-r-c]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : un polynôme $P \in \mathbb{R}[X]$ non constant sans racine réelle est de degré pair.

## Indices
1. Écris la décomposition de $P$ en irréductibles dans $\mathbb{R}[X]$.
2. Quels facteurs peuvent apparaître si $P$ n'a pas de racine réelle ?

## Étape clé
Sans racine réelle, la décomposition ne contient que des facteurs de degré $2$.

## Corrigé
**Vrai.** Dans la décomposition $P = a \prod (X - x_i)^{m_i} \prod (X^2 + p_j X + q_j)^{n_j}$, il n'y a aucun facteur $X - x_i$ puisque $P$ n'a pas de racine réelle. Donc $\deg P = 2\sum n_j$ est pair.

Par contraposée : un polynôme réel de degré impair a au moins une racine réelle.
