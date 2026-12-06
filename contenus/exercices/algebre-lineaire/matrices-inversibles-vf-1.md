---
id: matrices-inversibles-vf-1
type: vrai-faux
titre: "Somme de deux matrices inversibles"
notions: [matrices-inversibles]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: [somme-inversibles]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A$ et $B$ sont inversibles dans $\mathcal{M}_n(\mathbb{R})$, alors $A+B$ est inversible.

## Indices
1. Essaie $B=-A$.
2. Cherche aussi un exemple où $A+B$ est non nulle mais non inversible.

## Étape clé
$GL_n(\mathbb{R})$ est stable par produit, pas par somme.

## Corrigé
**Faux.** Avec $B=-I_n$ et $A=I_n$ : $A+B=0$. Un exemple moins extrême en taille $2$ : $A=I_2$ et $B=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$ (de déterminant $-1$), et $A+B=\begin{pmatrix}0&0\\0&2\end{pmatrix}$ n'est pas inversible.

## Erreurs fréquentes
- Confondre avec la stabilité par produit : $AB$ est bien inversible.
