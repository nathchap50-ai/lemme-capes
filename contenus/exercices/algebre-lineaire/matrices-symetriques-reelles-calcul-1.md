---
id: matrices-symetriques-reelles-calcul-1
type: calcul
titre: "Diagonaliser une matrice symétrique dans une base orthonormée"
notions: [matrices-symetriques-reelles]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [normalisation-oubliee]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $S=\begin{pmatrix}1&2\\2&-2\end{pmatrix}$. Trouve $O\in O_2(\mathbb{R})$ et $D$ diagonale telles que $S=ODO^{\top}$.

## Indices
1. $\operatorname{tr}S=-1$ et $\det S=-6$.
2. Vérifie que les deux vecteurs propres trouvés sont orthogonaux, puis normalise-les.

## Étape clé
$\chi_S=X^2+X-6=(X-2)(X+3)$.

## Corrigé
$\chi_S=X^2-(\operatorname{tr}S)X+\det S=X^2+X-6=(X-2)(X+3)$.
- $\lambda=2$ : $S-2I_2=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}$, d'où $x=2y$ et le vecteur $(2,1)$.
- $\lambda=-3$ : $S+3I_2=\begin{pmatrix}4&2\\2&1\end{pmatrix}$, d'où $y=-2x$ et le vecteur $(1,-2)$.

Ces vecteurs sont orthogonaux ($2-2=0$), de norme $\sqrt5$. Donc
$$
O=\frac{1}{\sqrt5}\begin{pmatrix}2&1\\1&-2\end{pmatrix},\qquad D=\begin{pmatrix}2&0\\0&-3\end{pmatrix},\qquad S=ODO^{\top}.
$$
**Contrôle.** $S(2,1)^{\top}=(4,2)^{\top}=2(2,1)^{\top}$ et $S(1,-2)^{\top}=(-3,6)^{\top}=-3(1,-2)^{\top}$.

## Erreurs fréquentes
- Garder $P=\begin{pmatrix}2&1\\1&-2\end{pmatrix}$ et écrire $S=PDP^{\top}$ : ici $P^{\top}P=5I_2$.
