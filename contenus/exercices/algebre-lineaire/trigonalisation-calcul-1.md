---
id: trigonalisation-calcul-1
type: calcul
titre: "Trigonaliser une matrice 2 × 2"
notions: [trigonalisation]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [scinde-donc-diagonalisable]
reponse: 'T=\begin{pmatrix}2&1\\0&2\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}$. Montre que $A$ est trigonalisable sur $\mathbb{R}$ et trouve $P$ inversible telle que $P^{-1}AP=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.

## Indices
1. Calcule $\chi_A$ et un vecteur propre $v_1$.
2. Complète $v_1$ en une base $(v_1,v_2)$ et calcule $Av_2$ dans cette base.
3. Choisis $v_2$ pour que le coefficient en haut à droite vaille $1$ : il faut $Av_2=v_1+2v_2$.

## Étape clé
Résoudre $(A-2I_2)v_2=v_1$ pour obtenir exactement la forme demandée.

## Corrigé
$\chi_A=X^2-4X+4=(X-2)^2$, scindé : $A$ est trigonalisable. $A-2I_2=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$, de noyau $\operatorname{Vect}(v_1)$ avec $v_1=(1,1)$.

On cherche $v_2$ avec $Av_2=v_1+2v_2$, c'est-à-dire $(A-2I_2)v_2=v_1$ : $x-y=1$. Prenons $v_2=(1,0)$. Vérification : $Av_2=(3,1)=(1,1)+2(1,0)$.

La famille $(v_1,v_2)$ est une base (déterminant $1\cdot 0-1\cdot 1=-1\neq 0$). Avec
$$
P=\begin{pmatrix}1&1\\1&0\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}2&1\\0&2\end{pmatrix}.
$$
$A$ n'est pas diagonalisable ($\dim E_2=1$), mais elle est trigonalisable.

## Erreurs fréquentes
- Prendre pour $v_2$ un vecteur quelconque : on obtient une matrice triangulaire, mais pas forcément avec $1$ en haut à droite.
