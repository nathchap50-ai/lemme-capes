---
id: isometries-espace-calcul-1
type: calcul
titre: "Axe et angle d'une rotation de l'espace"
notions: [isometries-espace]
geste: appliquer
difficulte: 3
duree: 20
profils: []
confusions: [signe-angle-rotation-par-la-trace]
reponse: '\frac{\pi}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une base orthonormée directe $(e_1,e_2,e_3)$, on considère $A=\frac13\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$. Montre que $A$ est une rotation, détermine son axe, puis son angle $\theta\in\,]-\pi,\pi]$ lorsque l'axe est orienté par $u=\frac{1}{\sqrt3}(1,1,1)$.

## Indices
1. Vérifie que $A$ est orthogonale et calcule $\det A$.
2. $\cos\theta=\frac{\mathrm{tr}A-1}{2}$.
3. Le signe de $\sin\theta$ est celui de $\det(u,e_1,Ae_1)$.

## Étape clé
$\mathrm{tr}A=2$, donc $\cos\theta=\frac12$ ; $\det(u,e_1,Ae_1)>0$.

## Corrigé
**Nature.** Les colonnes sont unitaires ($\frac{4+4+1}{9}=1$) et deux à deux orthogonales ($\frac{-2+4-2}{9}=0$, $\frac{4-2-2}{9}=0$, $\frac{-2-2+4}{9}=0$), donc $A\in O_3(\mathbb{R})$, et un calcul donne $\det A=1$ : $A$ est une rotation, différente de l'identité.

**Axe.** La somme des coefficients de chaque ligne vaut $1$, donc $A(1,1,1)=(1,1,1)$ ; l'axe est $\ker(A-I_3)=\mathbb{R}(1,1,1)$.

**Angle.** $\cos\theta=\frac{\mathrm{tr}A-1}{2}=\frac{2-1}{2}=\frac12$, donc $\theta=\pm\frac\pi3$. Avec $Ae_1=\frac13(2,2,-1)$ :
$$
\det(u,e_1,Ae_1)=\frac{1}{3\sqrt3}\begin{vmatrix}1&1&2\\1&0&2\\1&0&-1\end{vmatrix}=\frac{1}{3\sqrt3}\times 3>0,
$$
en développant selon la deuxième colonne : $-1\times\begin{vmatrix}1&2\\1&-1\end{vmatrix}=3$. Donc $\sin\theta>0$ et $\theta=\frac\pi3$.

## Erreurs fréquentes
- S'arrêter à $\cos\theta=\frac12$ et répondre $\frac\pi3$ sans étudier le signe.
- Oublier que changer l'orientation de l'axe change $\theta$ en $-\theta$.
