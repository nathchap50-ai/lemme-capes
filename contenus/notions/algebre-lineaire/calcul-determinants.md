---
id: calcul-determinants
titre: "Calcul de déterminants"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[determinant]]"]
ouvre_sur: ["[[polynome-caracteristique]]"]
voir_aussi: ["[[pivot-de-gauss]]", "[[interpolation-lagrange]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Méthodes usuelles pour calculer le [[determinant]] de $A=(a_{ij})\in\mathcal{M}_n(\mathbb{K})$.

- **Règle de Sarrus** : valable **uniquement** en taille $3$.
- **Développement selon une colonne $j$** (ou une ligne) : en notant $\Delta_{ij}$ le déterminant de la matrice obtenue en supprimant la ligne $i$ et la colonne $j$, on a $\det A=\sum_{i=1}^{n}(-1)^{i+j}a_{ij}\,\Delta_{ij}$. On choisit une ligne ou une colonne riche en zéros.
- **Opérations élémentaires** pour se ramener à une matrice triangulaire, en suivant l'effet de chaque opération (signe, facteur).
- **Matrices triangulaires par blocs** : si $A\in\mathcal{M}_p(\mathbb{K})$ et $D\in\mathcal{M}_q(\mathbb{K})$, alors $\det\begin{pmatrix}A&B\\0&D\end{pmatrix}=\det A\,\det D$.
- **Vandermonde** : pour $x_1,\dots,x_n\in\mathbb{K}$, $\det\big(x_j^{\,i-1}\big)_{1\leq i,j\leq n}=\prod_{1\leq i<j\leq n}(x_j-x_i)$ ; il est non nul si et seulement si les $x_i$ sont deux à deux distincts.

## Exemples et contre-exemples

Soit $D_n$ le déterminant de taille $n$ avec des $2$ sur la diagonale, des $-1$ juste au-dessus et juste en dessous, des $0$ ailleurs. En développant selon la première ligne, $D_n=2D_{n-1}-D_{n-2}$ pour $n\geq 3$, avec $D_1=2$ et $D_2=3$. La suite $(D_n)$ est arithmétique de raison $1$, donc $D_n=n+1$ (contrôle : $D_3=2\times 3-2=4$).

## Erreurs classiques

- Appliquer la règle de Sarrus en taille $4$ ou plus.
- Oublier le signe $(-1)^{i+j}$ dans un développement.
- Écrire $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det A\det D-\det B\det C$ pour des blocs quelconques : c'est faux en général.
- Effectuer $L_i\leftarrow 2L_i-L_j$ sans multiplier le résultat par $\frac{1}{2}$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; le déterminant de Vandermonde relie le sujet à l'[[interpolation-lagrange|interpolation de Lagrange]].
