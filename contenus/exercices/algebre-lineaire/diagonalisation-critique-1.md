---
id: diagonalisation-critique-1
type: critique
titre: "Scindé ne suffit pas"
notions: [diagonalisation]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [scinde-donc-diagonalisable]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat étudie la diagonalisabilité de $A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix}$. Trouve la ligne fausse et conclus.

## Raisonnement
1. $A$ est triangulaire, donc $\chi_A=(X-2)^2(X-3)$.
2. $\chi_A$ est scindé sur $\mathbb{R}$.
3. Les valeurs propres de $A$ sont $2$ (double) et $3$ (simple).
4. Un polynôme caractéristique scindé entraîne que $A$ est diagonalisable.

## Indices
1. Quelle est la condition nécessaire et suffisante complète ?
2. Calcule $\operatorname{rg}(A-2I_3)$.

## Étape clé
Comparer $\dim E_2$ à la multiplicité $2$.

## Corrigé
**La ligne 4 est fausse** : « scindé » est nécessaire, pas suffisant ; il faut en plus $\dim E_\lambda=m(\lambda)$ pour chaque valeur propre.

Ici $A-2I_3=\begin{pmatrix}0&1&0\\0&0&0\\0&0&1\end{pmatrix}$ est de rang $2$, donc $\dim E_2=3-2=1<2=m(2)$. La matrice $A$ **n'est pas** diagonalisable. Elle est trigonalisable (elle est déjà triangulaire).

## Erreurs fréquentes
- Confondre le théorème de trigonalisation (« scindé ») et le critère de diagonalisation.
