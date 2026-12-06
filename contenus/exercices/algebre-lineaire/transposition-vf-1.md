---
id: transposition-vf-1
type: vrai-faux
titre: "Produit de matrices symétriques"
notions: [transposition]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [symetriques-stables-produit]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : le produit de deux matrices symétriques de $\mathcal{M}_2(\mathbb{R})$ est symétrique.

## Indices
1. Calcule $(AB)^{\top}$ pour $A$ et $B$ symétriques.
2. Essaie $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$.

## Étape clé
$(AB)^{\top}=B^{\top}A^{\top}=BA$ : $AB$ est symétrique si et seulement si $AB=BA$.

## Corrigé
**Faux.** Avec $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, toutes deux symétriques :
$$
AB=\begin{pmatrix}0&1\\0&0\end{pmatrix},
$$
qui n'est pas symétrique. En général, pour $A$, $B$ symétriques, $(AB)^{\top}=BA$, donc $AB$ est symétrique si et seulement si $A$ et $B$ commutent.

## Erreurs fréquentes
- Écrire $(AB)^{\top}=A^{\top}B^{\top}=AB$.
