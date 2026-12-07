---
id: diagonalisation-vf-1
type: vrai-faux
titre: "Une valeur propre double"
notions: [diagonalisation]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [scinde-donc-diagonalisable, multiplicite-dimension]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : la matrice $A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}$ est diagonalisable sur $\mathbb{R}$.

## Indices
1. Calcule la trace et le déterminant, puis $\chi_A$.
2. Calcule le rang de $A-2I_2$.

## Étape clé
$\chi_A=(X-2)^2$ est scindé, mais $\dim E_2=1<2$.

## Corrigé
**Faux.** $\operatorname{tr}A=4$, $\det A=3+1=4$, donc $\chi_A=X^2-4X+4=(X-2)^2$. La seule valeur propre est $2$, de multiplicité $2$. Or
$$
A-2I_2=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}
$$
est de rang $1$, donc $\dim E_2=1<2$ : $A$ n'est pas diagonalisable. (Autre argument : diagonalisable avec une seule valeur propre $2$, elle serait égale à $2I_2$.)

Elle est en revanche trigonalisable, puisque $\chi_A$ est scindé (théorème de [[trigonalisation]], notion suivante).

## Erreurs fréquentes
- Conclure « diagonalisable » parce que $\chi_A$ est scindé.
