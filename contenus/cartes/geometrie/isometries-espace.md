---
notions: [isometries-espace]
origine: lemme
relecture: a-relire
---

## Rotation de l'espace : axe et angle {#rotation}
Si $f\in SO(E)$, $f\neq\mathrm{id}$, $\ker(f-\mathrm{id})$ est une droite (l'axe) ; dans une base orthonormée directe $(u,v,w)$ avec $u$ sur l'axe, la matrice est $\begin{pmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{pmatrix}$.

## Angle d'une rotation à partir de sa matrice $A$ {#angle}
$\cos\theta=\frac{\mathrm{tr}A-1}{2}$ ; le signe de $\sin\theta$ est celui de $\det(u,x,Ax)$ pour $x$ hors de l'axe orienté par $u$.

## Reconnaître une réflexion {#reflexion}
$A\in O_3(\mathbb{R})$ est une réflexion si et seulement si $\det A=-1$ et $\mathrm{tr}A=1$ ; son plan est $\ker(A-I_3)$.

## Symétrie orthogonale par rapport à une droite {#retournement}
C'est le retournement d'axe cette droite, rotation d'angle $\pi$, de déterminant $1$ : ce n'est pas une réflexion.

## Isométries indirectes sans vecteur fixe {#anti-rotation}
Les anti-rotations, composées commutatives d'une rotation et de la réflexion de plan orthogonal à son axe ; par exemple $-I_3$.
