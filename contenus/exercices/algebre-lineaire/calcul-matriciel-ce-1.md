---
id: calcul-matriciel-ce-1
type: contre-exemple
titre: "Un produit nul dans un seul ordre"
notions: [calcul-matriciel]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [produit-nul-facteur-nul]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve deux matrices $A,B\in\mathcal{M}_2(\mathbb{R})$ non nulles telles que $AB=0$ et $BA\neq 0$.

## Indices
1. Cherche parmi les matrices élémentaires $E_{ij}$.
2. $E_{ij}E_{kl}$ est nul si $j\neq k$ et vaut $E_{il}$ si $j=k$.

## Étape clé
Choisir les indices pour que le produit soit nul dans un ordre et pas dans l'autre : $E_{11}E_{21}$ et $E_{21}E_{11}$.

## Corrigé
Soient $A=E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=E_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Alors
$$
AB=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix},\qquad BA=\begin{pmatrix}0&0\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\1&0\end{pmatrix}\neq 0.
$$
Cet exemple montre à la fois que $\mathcal{M}_2(\mathbb{R})$ n'est pas intègre et que le produit n'est pas commutatif.

## Erreurs fréquentes
- Proposer $A=B=E_{12}$ : on a bien $AB=0$, mais aussi $BA=0$.
