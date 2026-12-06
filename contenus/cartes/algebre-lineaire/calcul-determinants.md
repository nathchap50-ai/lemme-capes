---
notions: [calcul-determinants]
origine: lemme
relecture: a-relire
---

## Domaine de validité de la règle de Sarrus {#sarrus}
Uniquement la taille $3$. En taille $4$, le déterminant a $24$ termes.

## Développement selon la colonne $j$ {#developpement}
$\det A=\sum_{i=1}^{n}(-1)^{i+j}a_{ij}\Delta_{ij}$, où $\Delta_{ij}$ est le déterminant obtenu en supprimant la ligne $i$ et la colonne $j$.

## Déterminant triangulaire par blocs {#blocs}
$\det\begin{pmatrix}A&B\\0&D\end{pmatrix}=\det A\,\det D$ pour des blocs diagonaux $A$ et $D$ carrés.

## Déterminant de Vandermonde {#vandermonde}
$\det\big(x_j^{\,i-1}\big)_{1\leq i,j\leq n}=\prod_{1\leq i<j\leq n}(x_j-x_i)$, non nul si et seulement si les $x_i$ sont deux à deux distincts.

## Effet de $L_i\leftarrow 2L_i-L_j$ {#facteur}
Le déterminant est multiplié par $2$ : il faudra diviser par $2$ à la fin.

## Méthode pour un déterminant « $a$ sur la diagonale, $b$ ailleurs » {#somme-colonnes}
Ajouter toutes les colonnes à la première, factoriser $a+(n-1)b$, puis soustraire la première ligne aux autres : on trouve $\big(a+(n-1)b\big)(a-b)^{n-1}$.
