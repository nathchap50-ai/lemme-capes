---
id: rang-matrice-demo-1
type: demonstration
titre: "Matrices de rang 1"
notions: [rang-matrice]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$. Montre que $\operatorname{rg}A=1$ si et seulement s'il existe des colonnes non nulles $X\in\mathcal{M}_{n,1}(\mathbb{K})$ et $Y\in\mathcal{M}_{p,1}(\mathbb{K})$ telles que $A=XY^{\top}$. Application : écris $\begin{pmatrix}2&4&-2\\1&2&-1\end{pmatrix}$ sous cette forme.

## Indices
1. Si $\operatorname{rg}A=1$, l'image est une droite $\operatorname{Vect}(X)$ : chaque colonne $C_j$ est un multiple $y_jX$.
2. Quelle est la $j$-ième colonne de $XY^{\top}$ ?

## Étape clé
La $j$-ième colonne de $XY^{\top}$ est $y_jX$.

## Corrigé
**Calcul préliminaire.** Pour $Y=(y_1,\dots,y_p)^{\top}$, la $j$-ième colonne de $XY^{\top}$ est $y_jX$.

**Sens direct.** Si $\operatorname{rg}A=1$, $\operatorname{Im}A$ est une droite $\operatorname{Vect}(X)$ avec $X\neq 0$. Chaque colonne $C_j$ de $A$ est dans $\operatorname{Im}A$, donc $C_j=y_jX$ pour un scalaire $y_j$. Avec $Y=(y_1,\dots,y_p)^{\top}$, on a $A=XY^{\top}$ ; $Y\neq 0$ car $A\neq 0$.

**Réciproque.** Si $A=XY^{\top}$ avec $X,Y$ non nulles, toutes les colonnes $y_jX$ sont dans $\operatorname{Vect}(X)$, et l'une au moins est non nulle (un $y_j$ est non nul). Donc $\operatorname{Im}A=\operatorname{Vect}(X)$ et $\operatorname{rg}A=1$.

**Application.** Les colonnes sont $(2,1)^{\top}$, $(4,2)^{\top}=2(2,1)^{\top}$ et $(-2,-1)^{\top}=-(2,1)^{\top}$ :
$$
\begin{pmatrix}2&4&-2\\1&2&-1\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}\begin{pmatrix}1&2&-1\end{pmatrix}.
$$

## Erreurs fréquentes
- Écrire $Y^{\top}X$ (un scalaire) au lieu de $XY^{\top}$ (une matrice $n\times p$).
