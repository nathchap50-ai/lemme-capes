---
id: matrices-equivalentes-semblables-demo-1
type: demonstration
titre: "Les matrices semblables à une matrice scalaire"
notions: [diagonalisation, matrices-equivalentes-semblables]
geste: rediger-preuve
difficulte: 1
duree: 10
profils: []
confusions: [invariants-suffisants-similitude]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soit $\lambda\in\mathbb{K}$. Montre que la seule matrice semblable à $\lambda I_n$ est $\lambda I_n$.
2. En déduire qu'une matrice $A\in\mathcal{M}_n(\mathbb{K})$ diagonalisable qui n'a qu'une seule valeur propre $\lambda$ est égale à $\lambda I_n$.
3. Application : $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ est-elle diagonalisable ?

## Indices
1. Calcule $P^{-1}(\lambda I_n)P$.
2. Si $A$ est diagonalisable, à quelle matrice diagonale est-elle semblable ?

## Étape clé
$\lambda I_n$ commute avec toute matrice : $P^{-1}(\lambda I_n)P=\lambda P^{-1}P=\lambda I_n$.

## Corrigé
**1.** Pour $P\in GL_n(\mathbb{K})$, $P^{-1}(\lambda I_n)P=\lambda P^{-1}P=\lambda I_n$. Toute matrice semblable à $\lambda I_n$ est donc $\lambda I_n$.

**2.** Si $A$ est diagonalisable, $A=PDP^{-1}$ avec $D$ diagonale dont les coefficients sont les valeurs propres de $A$. S'il n'y en a qu'une, $D=\lambda I_n$, et $A=P(\lambda I_n)P^{-1}=\lambda I_n$.

**3.** La matrice est triangulaire, de seule valeur propre $2$. Si elle était diagonalisable, elle serait égale à $2I_2$, ce qui n'est pas le cas : elle n'est pas diagonalisable.

## Erreurs fréquentes
- Pour la question 3, chercher à calculer les sous-espaces propres alors que l'argument de la question 2 conclut en une ligne.
