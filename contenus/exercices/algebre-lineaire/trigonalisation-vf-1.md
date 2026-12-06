---
id: trigonalisation-vf-1
type: vrai-faux
titre: "Trigonaliser dans R en dimension 3"
notions: [trigonalisation]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [reelle-donc-trigonalisable]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute matrice de $\mathcal{M}_3(\mathbb{R})$ est trigonalisable sur $\mathbb{R}$.

## Indices
1. Une matrice de $\mathcal{M}_3(\mathbb{R})$ a toujours au moins une valeur propre réelle (degré impair). Cela suffit-il ?
2. Place un bloc de rotation dans une matrice diagonale par blocs.

## Étape clé
Une valeur propre réelle ne suffit pas : il faut que $\chi_A$ soit **entièrement** scindé sur $\mathbb{R}$.

## Corrigé
**Faux.** Soit $A=\begin{pmatrix}1&0&0\\0&0&-1\\0&1&0\end{pmatrix}$. Par calcul par blocs, $\chi_A=(X-1)(X^2+1)$, qui n'est pas scindé sur $\mathbb{R}$. Par le théorème de trigonalisation, $A$ n'est pas trigonalisable sur $\mathbb{R}$. Elle l'est sur $\mathbb{C}$.

## Erreurs fréquentes
- Croire qu'il suffit d'avoir une valeur propre réelle.
