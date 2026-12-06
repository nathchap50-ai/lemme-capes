---
id: isometries-vectorielles
titre: "Isométries vectorielles et matrices orthogonales"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[bases-orthonormees]]"]
ouvre_sur: ["[[isometries-plan]]"]
voir_aussi: ["[[isometries-espace]]", "[[projections-orthogonales]]", "[[matrices-symetriques-reelles]]", "[[determinant]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un espace euclidien de dimension $n\geq1$. Un endomorphisme $f$ de $E$ est une **isométrie vectorielle** (ou automorphisme orthogonal) si

$$
\forall x\in E,\quad \|f(x)\|=\|x\| .
$$

Une matrice $A\in\mathcal{M}_n(\mathbb{R})$ est **orthogonale** si ${}^tA\,A=I_n$. On note $O(E)$ et $O_n(\mathbb{R})$ les ensembles correspondants, $SO(E)$ et $SO_n(\mathbb{R})$ les sous-ensembles d'éléments de déterminant $1$ (isométries **directes**, ou rotations).

## Énoncé

1. **Caractérisations.** Pour $f\in\mathcal{L}(E)$, sont équivalents : (i) $f$ conserve la norme ; (ii) $f$ conserve le produit scalaire ; (iii) $f$ transforme une base orthonormée (ou toutes) en une base orthonormée ; (iv) la matrice de $f$ dans une base orthonormée est orthogonale. L'équivalence (i)$\iff$(ii) vient de l'identité de polarisation $\langle x,y\rangle=\frac12\left(\|x+y\|^2-\|x\|^2-\|y\|^2\right)$.
2. **Matrices orthogonales.** $A\in O_n(\mathbb{R})$ si et seulement si ses colonnes (ou ses lignes) forment une base orthonormée de $\mathbb{R}^n$ usuel ; alors $A^{-1}={}^tA$ et $\det A\in\{-1,1\}$.
3. **Structure.** $O(E)$ est un sous-groupe de $GL(E)$ et $SO(E)$ est un sous-groupe distingué d'indice $2$ (noyau de $\det$).
4. **Propriétés spectrales.** Les seules valeurs propres réelles possibles d'une isométrie sont $1$ et $-1$. Si $F$ est un sous-espace stable par $f\in O(E)$, alors $F^\perp$ est aussi stable. On en déduit que toute isométrie admet, dans une base orthonormée convenable, une matrice diagonale par blocs formée de blocs $(1)$, $(-1)$ et de blocs de rotation $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
5. **Symétries orthogonales.** Une symétrie $s$ est une isométrie si et seulement si elle est orthogonale (ses sous-espaces propres $\ker(s-\mathrm{id})$ et $\ker(s+\mathrm{id})$ sont orthogonaux). Une **réflexion** est une symétrie orthogonale par rapport à un hyperplan ; toute isométrie de $E$ est composée d'au plus $n$ réflexions.

Cas des petites dimensions : voir [[isometries-plan]] et [[isometries-espace]].

## Exemples et contre-exemples

- $A=\frac13\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$ : les colonnes sont de norme $1$ ($\frac{4+4+1}{9}=1$) et deux à deux orthogonales, donc $A\in O_3(\mathbb{R})$.
- $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ est de déterminant $1$ mais n'est pas orthogonale : $\det A=\pm1$ ne suffit pas.
- $2\,\mathrm{id}_E$ conserve l'orthogonalité mais n'est pas une isométrie ; une projection orthogonale distincte de $\mathrm{id}_E$ n'est pas une isométrie (elle n'est pas injective).

## Erreurs classiques

- Croire qu'une matrice orthogonale est une matrice de projection orthogonale, ou qu'une matrice dont les colonnes sont seulement orthogonales (non normées) est orthogonale.
- Lire la matrice d'une isométrie dans une base qui n'est pas orthonormée : elle n'y est en général pas orthogonale.
- Appeler « isométrie » toute application qui conserve les angles.

## À l'oral

Programme spécifique bac+5 et programme bac+3 (groupes des isométries) ; à l'oral bac+3, notion mise en jeu dans les exercices d'algèbre bilinéaire ou de géométrie.
