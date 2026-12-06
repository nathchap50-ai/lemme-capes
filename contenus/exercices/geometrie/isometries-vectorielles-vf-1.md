---
id: isometries-vectorielles-vf-1
type: vrai-faux
titre: "Déterminant 1 et matrice orthogonale"
notions: [isometries-vectorielles]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: [determinant-un-donc-orthogonale]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute matrice carrée réelle de déterminant $1$ est orthogonale.

## Indices
1. Une matrice orthogonale a des colonnes de norme $1$.
2. Pense à une matrice triangulaire.

## Étape clé
$\begin{pmatrix}1&1\\0&1\end{pmatrix}$.

## Corrigé
**Faux.** $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ a pour déterminant $1$, mais sa deuxième colonne $(1,1)$ a pour norme $\sqrt2$ : ${}^tTT=\begin{pmatrix}1&1\\1&2\end{pmatrix}\neq I_2$. Elle ne conserve pas la norme : $T(0,1)=(1,1)$.

Seule la réciproque est vraie : une matrice orthogonale vérifie $\det({}^tA)\det A=1$, donc $\det A=\pm 1$.

## Erreurs fréquentes
- Confondre une condition nécessaire ($\det A=\pm1$) avec une condition suffisante.
- Proposer $2I_2$, dont le déterminant vaut $4$ : ce n'est pas un contre-exemple à l'énoncé.
