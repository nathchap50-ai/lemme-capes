---
id: polynome-caracteristique-calcul-1
type: calcul
titre: "Polynôme caractéristique de J − I"
notions: [polynome-caracteristique]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [convention-chi-signe]
reponse: '(X-2)(X+1)^2'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule et factorise le polynôme caractéristique de $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$.

## Indices
1. Dans $XI_3-A$, ajoute toutes les colonnes à la première.
2. Factorise $X-2$, puis soustrais la première ligne aux autres.

## Étape clé
La somme de chaque ligne de $XI_3-A$ vaut $X-2$ : c'est le facteur à extraire.

## Corrigé
$$
\chi_A=\det\begin{pmatrix}X&-1&-1\\-1&X&-1\\-1&-1&X\end{pmatrix}.
$$
$C_1\leftarrow C_1+C_2+C_3$ : la première colonne devient $(X-2,X-2,X-2)$. On factorise :
$$
\chi_A=(X-2)\det\begin{pmatrix}1&-1&-1\\1&X&-1\\1&-1&X\end{pmatrix}.
$$
$L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ donnent les lignes $(0,X+1,0)$ et $(0,0,X+1)$. La matrice est triangulaire :
$$
\chi_A=(X-2)(X+1)^2.
$$
**Contrôles.** $\operatorname{tr}A=0=2-1-1$ et $\det A=2=2\cdot(-1)^2$ (règle de Sarrus : $0+1+1-0-0-0=2$).

## Erreurs fréquentes
- Développer brutalement et chercher les racines d'un polynôme de degré $3$ sans factorisation.
