---
id: formule-du-binome-ce-1
type: contre-exemple
titre: "Deux matrices pour qui le binôme échoue"
notions: [calcul-matriciel, formule-du-binome]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [binome-newton-sans-commutation]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve deux matrices $A,B\in\mathcal{M}_2(\mathbb{R})$ telles que $(A+B)^2\neq A^2+2AB+B^2$. Explique ensuite pourquoi l'égalité équivaut à $AB=BA$.

## Indices
1. Développe $(A+B)^2=(A+B)(A+B)$ sans rien commuter.
2. Cherche des matrices simples, avec beaucoup de zéros, telles que $AB\neq BA$.
3. Essaie $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$.

## Étape clé
Le développement honnête $(A+B)^2=A^2+AB+BA+B^2$, qui montre que l'écart vaut $BA-AB$.

## Corrigé
Pour toutes matrices carrées $A,B$ de même taille, la distributivité donne
$$
(A+B)^2=A^2+AB+BA+B^2,\quad\text{donc}\quad(A+B)^2-(A^2+2AB+B^2)=BA-AB.
$$
L'égalité $(A+B)^2=A^2+2AB+B^2$ équivaut donc à $AB=BA$.

Prenons $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Alors
$$
AB=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad BA=\begin{pmatrix}0&0\\0&1\end{pmatrix},\qquad A^2=B^2=0.
$$
D'une part $A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ et $(A+B)^2=I_2$. D'autre part $A^2+2AB+B^2=\begin{pmatrix}2&0\\0&0\end{pmatrix}$. Ces deux matrices sont différentes.

## Erreurs fréquentes
- Choisir deux matrices diagonales, ou une matrice et l'identité : elles commutent et ne conviennent pas.
- Conclure que la formule du binôme est « fausse pour les matrices » : elle reste vraie pour des matrices qui commutent.
