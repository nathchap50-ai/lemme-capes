---
id: isometries-plan-demo-1
type: demonstration
titre: "Composée de deux réflexions vectorielles"
notions: [isometries-plan]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [composee-ordre-indifferent]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $\theta\in\mathbb{R}$, on pose $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ et $S_\theta=\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}$.

1. Démontre que $S_\theta S_\varphi=R_{\theta-\varphi}$.
2. En déduire que, dans un plan euclidien orienté, la composée de deux réflexions est une rotation, et que l'ordre de composition change l'angle en son opposé.

## Indices
1. Effectue le produit et reconnais les formules d'addition.
2. Rappelle-toi que $S_\theta$ est la matrice d'une réflexion dans une base orthonormée directe.

## Étape clé
$\cos\theta\cos\varphi+\sin\theta\sin\varphi=\cos(\theta-\varphi)$ et $\sin\theta\cos\varphi-\cos\theta\sin\varphi=\sin(\theta-\varphi)$.

## Corrigé
1. 
$$
S_\theta S_\varphi=\begin{pmatrix}\cos\theta\cos\varphi+\sin\theta\sin\varphi&\cos\theta\sin\varphi-\sin\theta\cos\varphi\\\sin\theta\cos\varphi-\cos\theta\sin\varphi&\sin\theta\sin\varphi+\cos\theta\cos\varphi\end{pmatrix}=\begin{pmatrix}\cos(\theta-\varphi)&-\sin(\theta-\varphi)\\\sin(\theta-\varphi)&\cos(\theta-\varphi)\end{pmatrix}=R_{\theta-\varphi}.
$$

2. Dans une base orthonormée directe, toute réflexion a une matrice de la forme $S_\theta$. Si $s$ et $s'$ ont pour matrices $S_\theta$ et $S_\varphi$, alors $s\circ s'$ a pour matrice $R_{\theta-\varphi}$ : c'est la rotation d'angle $\theta-\varphi$. En échangeant l'ordre, $s'\circ s$ a pour matrice $S_\varphi S_\theta=R_{\varphi-\theta}$ : la rotation d'angle opposé, qui est la réciproque de la précédente. Les deux coïncident seulement si $\theta-\varphi\equiv 0\pmod\pi$, c'est-à-dire si les axes sont égaux ou perpendiculaires.

## Erreurs fréquentes
- Se tromper de signe dans le coefficient en haut à droite.
- Conclure que la composée est une réflexion parce que chaque facteur en est une ; le déterminant vaut $(-1)^2=1$.
