---
id: polynome-caracteristique-vf-1
type: vrai-faux
titre: "Polynôme caractéristique de la transposée"
notions: [polynome-caracteristique]
geste: rappeler
difficulte: 1
duree: 5
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour toute $A\in\mathcal{M}_n(\mathbb{K})$, $A$ et $A^{\top}$ ont le même polynôme caractéristique.

## Indices
1. Transpose la matrice $XI_n-A$.
2. Le déterminant est invariant par transposition.

## Étape clé
$(XI_n-A)^{\top}=XI_n-A^{\top}$.

## Corrigé
**Vrai.** $\chi_{A^{\top}}=\det(XI_n-A^{\top})=\det\big((XI_n-A)^{\top}\big)=\det(XI_n-A)=\chi_A$.

Conséquence : $A$ et $A^{\top}$ ont les mêmes valeurs propres, avec les mêmes multiplicités. Leurs sous-espaces propres sont en général différents, mais de mêmes dimensions ($\operatorname{rg}(A-\lambda I_n)=\operatorname{rg}(A-\lambda I_n)^{\top}$).

## Erreurs fréquentes
- Croire que $A$ et $A^{\top}$ ont les mêmes vecteurs propres : pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$, $(1,1)$ est propre pour $A$ mais pas pour $A^{\top}$.
