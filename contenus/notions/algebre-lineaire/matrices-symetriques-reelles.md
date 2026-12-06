---
id: matrices-symetriques-reelles
titre: "Matrices symétriques réelles et théorème spectral"
domaine: algebre-lineaire
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[diagonalisation]]", "[[bases-orthonormees]]"]
ouvre_sur: []
voir_aussi: ["[[transposition]]", "[[produit-scalaire-abstrait]]", "[[projections-orthogonales]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème spectral.** Soit $S\in\mathcal{S}_n(\mathbb{R})$ une matrice symétrique **réelle**. Alors il existe une matrice orthogonale $O\in O_n(\mathbb{R})$ (c'est-à-dire $O^{\top}O=I_n$) et une matrice diagonale réelle $D$ telles que
$$
S=ODO^{\top}=ODO^{-1}.
$$
De façon équivalente : les valeurs propres de $S$ sont réelles, ses sous-espaces propres sont deux à deux orthogonaux pour le produit scalaire canonique, et $\mathbb{R}^n$ admet une base orthonormée formée de vecteurs propres de $S$.

Version géométrique : un endomorphisme symétrique d'un espace euclidien ($\langle f(x),y\rangle=\langle x,f(y)\rangle$ pour tous $x,y$) est diagonalisable dans une base orthonormée ([[bases-orthonormees]]).

Point clé de la preuve : si $SX=\lambda X$ et $SY=\mu Y$ avec $\lambda\neq\mu$, alors $\lambda X^{\top}Y=(SX)^{\top}Y=X^{\top}SY=\mu X^{\top}Y$, donc $X^{\top}Y=0$.

## Exemples et contre-exemples

- $S=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ : valeurs propres $1$ et $3$, vecteurs propres orthogonaux $(1,-1)$ et $(1,1)$. Après normalisation, $O=\frac{1}{\sqrt 2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ et $S=O\operatorname{diag}(1,3)\,O^{\top}$.
- L'hypothèse « réelle » est indispensable : $\begin{pmatrix}1&i\\ i&-1\end{pmatrix}$ est symétrique complexe, de trace $0$ et de déterminant $-1-i^2=0$, donc de polynôme caractéristique $X^2$ ; non nulle et nilpotente, elle n'est pas diagonalisable.
- $\begin{pmatrix}1&1\\0&2\end{pmatrix}$ est diagonalisable (valeurs propres distinctes) mais pas dans une base orthonormée : ses vecteurs propres $(1,0)$ et $(1,1)$ ne sont pas orthogonaux.

## Erreurs classiques

- Appliquer le théorème à une matrice symétrique à coefficients complexes.
- Croire qu'une matrice diagonalisable sur $\mathbb{R}$ est symétrique.
- Oublier de normaliser les vecteurs propres, ou d'orthonormaliser une base d'un sous-espace propre de dimension au moins $2$ : sans cela, $P^{-1}\neq P^{\top}$.

## À l'oral

Notion mise en jeu à l'oral bac+3 (profil licence) ; elle s'illustre par la réduction des formes quadratiques et des coniques, ou par les matrices de covariance en statistique.
