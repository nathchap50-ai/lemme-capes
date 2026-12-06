---
id: isometries-plan-calcul-1
type: calcul
titre: "Axe d'une réflexion à partir de sa matrice"
notions: [isometries-plan]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [axe-reflexion-angle-theta]
reponse: 'y=\frac{1}{2}x'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une base orthonormée $(e_1,e_2)$ d'un plan euclidien, $f$ a pour matrice $S=\frac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}$. Justifie que $f$ est une réflexion et donne une équation de son axe dans le repère associé.

## Indices
1. Vérifie que $S$ est orthogonale et calcule son déterminant.
2. L'axe est $\ker(S-I_2)$ ; tu peux aussi utiliser le demi-angle.

## Étape clé
$S=S_\theta$ avec $\cos\theta=\frac35$, $\sin\theta=\frac45$ ; l'axe est dirigé par $\left(\cos\frac\theta2,\sin\frac\theta2\right)$.

## Corrigé
Les colonnes $\frac15(3,4)$ et $\frac15(4,-3)$ sont unitaires et orthogonales ($12-12=0$), donc $S$ est orthogonale ; $\det S=\frac{-9-16}{25}=-1$. Une isométrie vectorielle du plan de déterminant $-1$ est une réflexion.

Son axe est $\ker(S-I_2)$ : $\frac15\begin{pmatrix}-2&4\\4&-8\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=0\iff x=2y$. L'axe est la droite $y=\frac12x$, dirigée par $(2,1)$. On vérifie $S(2,1)=\frac15(6+4,\ 8-3)=(2,1)$.

Avec le demi-angle : $\cos^2\frac\theta2=\frac{1+\cos\theta}{2}=\frac45$, d'où une direction $\left(\frac{2}{\sqrt5},\frac{1}{\sqrt5}\right)$, colinéaire à $(2,1)$.

## Erreurs fréquentes
- Prendre pour axe la droite d'angle $\theta$, dirigée par $(3,4)$.
- Résoudre $S X=0$ au lieu de $SX=X$.
