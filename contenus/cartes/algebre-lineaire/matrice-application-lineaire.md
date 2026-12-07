---
notions: [matrice-application-lineaire]
origine: lemme
relecture: a-relire
---

## Comment se construit $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)$ ? {#colonnes}
Sa $j$-ième **colonne** contient les coordonnées de $f(e_j)$ dans la base $\mathcal{C}$ de l'espace d'arrivée.

## Format de la matrice de $f\in\mathcal{L}(E,F)$ {#format}
$\dim F$ lignes et $\dim E$ colonnes : $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)\in\mathcal{M}_{n,p}(\mathbb{K})$ avec $n=\dim F$, $p=\dim E$.

## Calculer l'image d'un vecteur avec la matrice {#yax}
Si $X$ est la colonne des coordonnées de $x$ dans $\mathcal{B}$, celle de $f(x)$ dans $\mathcal{C}$ est $Y=AX$.

## Matrice d'une composée {#composition}
$\operatorname{Mat}_{\mathcal{B},\mathcal{D}}(g\circ f)=\operatorname{Mat}_{\mathcal{C},\mathcal{D}}(g)\,\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)$ : l'ordre est celui de la composition.

## Matrice de la dérivation sur $\mathcal{P}_2$ dans $(1,x,x^2)$ {#derivation}
$\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$ : $D(1)=0$, $D(x)=1$, $D(x^2)=2x$ ($\mathcal{P}_2$ : fonctions polynomiales de degré au plus $2$).
