---
id: matrice-application-lineaire-calcul-1
type: calcul
titre: "Matrice de la transposition"
notions: [matrice-application-lineaire]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [lignes-colonnes-matrice]
reponse: '\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\varphi:\mathcal{M}_2(\mathbb{R})\to\mathcal{M}_2(\mathbb{R})$, $M\mapsto M^{\top}$. Donne sa matrice dans la base $(E_{11},E_{12},E_{21},E_{22})$, où $E_{ij}$ a un $1$ en position $(i,j)$ et des $0$ ailleurs.

## Indices
1. Calcule $\varphi(E_{ij})=E_{ij}^{\top}$ pour chacune des quatre matrices.
2. Écris les coordonnées de chaque image dans la base donnée et range-les en colonnes.

## Étape clé
$E_{ij}^{\top}=E_{ji}$ : les vecteurs $E_{12}$ et $E_{21}$ sont échangés, les deux autres sont fixes.

## Corrigé
$\varphi(E_{11})=E_{11}$, $\varphi(E_{12})=E_{21}$, $\varphi(E_{21})=E_{12}$, $\varphi(E_{22})=E_{22}$. Les colonnes de coordonnées sont $(1,0,0,0)$, $(0,0,1,0)$, $(0,1,0,0)$, $(0,0,0,1)$ :
$$
\operatorname{Mat}(\varphi)=\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{pmatrix}.
$$
On vérifie que cette matrice est de carré $I_4$, ce qui traduit $\varphi\circ\varphi=\mathrm{id}$ : $\varphi$ est une symétrie (par rapport aux matrices symétriques, parallèlement aux matrices antisymétriques).

## Erreurs fréquentes
- Écrire la matrice $2\times 2$ « transposée » au lieu de la matrice $4\times 4$ de l'application.
