---
id: determinant-endomorphisme-vf-1
type: vrai-faux
titre: "Déterminant de la transposition"
notions: [determinant-endomorphisme]
geste: appliquer
difficulte: 3
duree: 15
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : le déterminant de l'endomorphisme $\varphi:M\mapsto M^{\top}$ de $\mathcal{M}_n(\mathbb{R})$ vaut $(-1)^{n(n-1)/2}$.

## Indices
1. $\varphi$ est une symétrie : par rapport à quel sous-espace, parallèlement à quel sous-espace ?
2. Quel est le déterminant d'une symétrie dans une base adaptée ?

## Étape clé
$\mathcal{M}_n(\mathbb{R})=\mathcal{S}_n(\mathbb{R})\oplus\mathcal{A}_n(\mathbb{R})$, avec $\varphi=\mathrm{id}$ sur $\mathcal{S}_n$ et $\varphi=-\mathrm{id}$ sur $\mathcal{A}_n$.

## Corrigé
**Vrai.** $\varphi$ vérifie $\varphi\circ\varphi=\mathrm{id}$ : c'est la symétrie par rapport à $\mathcal{S}_n(\mathbb{R})$ parallèlement à $\mathcal{A}_n(\mathbb{R})$. Dans une base obtenue en concaténant une base de $\mathcal{S}_n$ et une base de $\mathcal{A}_n$, sa matrice est diagonale, avec $\frac{n(n+1)}{2}$ coefficients égaux à $1$ et $\frac{n(n-1)}{2}$ égaux à $-1$. Donc
$$
\det\varphi=(-1)^{n(n-1)/2}.
$$
Contrôle : pour $n=2$, on trouve $-1$, comme avec la matrice de $\varphi$ dans la base $(E_{11},E_{12},E_{21},E_{22})$. Pour $n=4$, $\det\varphi=(-1)^6=1$.

## Erreurs fréquentes
- Confondre $\det\varphi$ avec $\det(M^{\top})=\det M$, qui concerne une matrice $M$, pas l'application $\varphi$.
