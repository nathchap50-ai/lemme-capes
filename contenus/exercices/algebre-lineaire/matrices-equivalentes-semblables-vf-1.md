---
id: matrices-equivalentes-semblables-vf-1
type: vrai-faux
titre: "Trace et déterminant suffisent-ils ?"
notions: [determinant, matrices-equivalentes-semblables]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [invariants-suffisants-similitude]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : deux matrices de $\mathcal{M}_2(\mathbb{R})$ qui ont la même trace et le même déterminant sont semblables.

## Indices
1. Cherche une matrice qui a la même trace et le même déterminant que $I_2$.
2. Quelles matrices sont semblables à $I_2$ ?

## Étape clé
Une matrice scalaire n'est semblable qu'à elle-même.

## Corrigé
**Faux.** $I_2$ et $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ont pour trace $2$ et pour déterminant $1$. Si $T=P^{-1}I_2P$, alors $T=I_2$ : contradiction. Elles ne sont pas semblables.

Ce qui est vrai : deux matrices de $\mathcal{M}_2(\mathbb{K})$ **non scalaires** de même trace et même déterminant sont semblables (voir l'exercice « Réduction des matrices 2 × 2 non scalaires », avec les éléments propres).

## Erreurs fréquentes
- Croire qu'une liste d'invariants nécessaires forme une caractérisation.
