---
notions: [matrices-symetriques-reelles]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Théorème spectral (forme matricielle) {#spectral}
Si $S\in\mathcal{S}_n(\mathbb{R})$, il existe $O\in O_n(\mathbb{R})$ et $D$ diagonale réelle telles que $S=ODO^{\top}$.

## Matrice orthogonale {#orthogonale}
$O^{\top}O=I_n$, c'est-à-dire $O^{-1}=O^{\top}$ : ses colonnes forment une base orthonormée de $\mathbb{R}^n$.

## Vecteurs propres de $S$ symétrique réelle pour $\lambda\neq\mu$ {#orthogonalite}
Ils sont orthogonaux : $\lambda X^{\top}Y=(SX)^{\top}Y=X^{\top}SY=\mu X^{\top}Y$, donc $X^{\top}Y=0$.

## L'hypothèse « réelle » est-elle utile ? {#reelle}
Oui : $\begin{pmatrix}2&i\\i&0\end{pmatrix}$ est symétrique, de polynôme caractéristique $(X-1)^2$, différente de $I_2$, donc non diagonalisable.

## Réciproque du théorème spectral {#reciproque}
Si $A=ODO^{\top}$ avec $O$ orthogonale et $D$ diagonale réelle, alors $A^{\top}=OD^{\top}O^{\top}=A$ : $A$ est symétrique.

## Construire $O$ en pratique {#construire}
Une base de chaque sous-espace propre, orthonormalisée (Gram-Schmidt si la dimension est au moins $2$), puis la réunion de ces bases.
