---
id: anneaux-corps-ce-1
type: contre-exemple
titre: "Le binôme pour des matrices"
notions: [anneaux-corps]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [binome-sans-commutation]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne deux matrices $A, B \in \mathcal{M}_2(\mathbb{R})$ telles que $(A + B)^2 \neq A^2 + 2AB + B^2$, en vérifiant par le calcul.

## Indices
1. Il faut $AB \neq BA$.
2. Essaie $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.

## Étape clé
$(A + B)^2 - (A^2 + 2AB + B^2) = BA - AB$.

## Corrigé
Avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$ :
$$
AB = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \quad BA = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}, \quad A^2 = B^2 = 0.
$$
$A + B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, donc $(A + B)^2 = I_2$. Mais $A^2 + 2AB + B^2 = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix} \neq I_2$.

En général, $(A + B)^2 = A^2 + AB + BA + B^2$ : la formule du binôme demande $AB = BA$.
