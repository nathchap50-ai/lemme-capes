---
id: pivot-de-gauss-calcul-1
type: calcul
titre: "Inverse par Gauss-Jordan"
notions: [pivot-de-gauss, matrices-inversibles]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\begin{pmatrix}-1&-2&2\\1&1&-1\\-1&0&1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Par la méthode de Gauss-Jordan, montre que $A=\begin{pmatrix}1&2&0\\0&1&1\\1&2&1\end{pmatrix}$ est inversible et calcule $A^{-1}$.

## Indices
1. Écris la matrice augmentée $(A\mid I_3)$.
2. Commence par $L_3\leftarrow L_3-L_1$ : la troisième ligne devient très simple.
3. Remonte ensuite pour annuler les coefficients au-dessus des pivots.

## Étape clé
Appliquer chaque opération à **toute** la ligne de la matrice augmentée, partie droite comprise.

## Corrigé
$$
\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\1&2&1&0&0&1\end{array}\right)
$$
$L_3\leftarrow L_3-L_1$ : la troisième ligne devient $(0,0,1\mid -1,0,1)$.

$L_2\leftarrow L_2-L_3$ : la deuxième ligne devient $(0,1,0\mid 1,1,-1)$.

$L_1\leftarrow L_1-2L_2$ : la première ligne devient $(1,0,0\mid -1,-2,2)$.

On obtient $(I_3\mid A^{-1})$, donc $A$ est inversible et
$$
A^{-1}=\begin{pmatrix}-1&-2&2\\1&1&-1\\-1&0&1\end{pmatrix}.
$$
**Vérification.** Ligne $3$ de $A$, $(1,2,1)$, par les colonnes de $A^{-1}$ : $-1+2-1=0$, $-2+2+0=0$, $2-2+1=1$. Les autres lignes se vérifient de même ; on trouve $AA^{-1}=I_3$.

## Erreurs fréquentes
- N'appliquer les opérations qu'à la partie gauche.
- Mélanger opérations sur les lignes et sur les colonnes dans la même réduction : on n'obtient plus $A^{-1}$.
