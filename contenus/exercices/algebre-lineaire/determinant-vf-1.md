---
id: determinant-vf-1
type: vrai-faux
titre: "Une racine carrée de −I"
notions: [determinant]
geste: appliquer
difficulte: 2
duree: 8
profils: []
confusions: [det-homogeneite]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : s'il existe $A\in\mathcal{M}_n(\mathbb{R})$ telle que $A^2=-I_n$, alors $n$ est pair.

## Indices
1. Prends le déterminant des deux membres.
2. Un carré de réel est positif.

## Étape clé
$(\det A)^2=\det(-I_n)=(-1)^n$.

## Corrigé
**Vrai.** En prenant le déterminant : $(\det A)^2=\det(A^2)=\det(-I_n)=(-1)^n$. Le membre de gauche est un réel positif ou nul, donc $(-1)^n\geq 0$, ce qui impose $n$ pair.

Réciproquement, pour $n=2$, $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ convient, et pour $n=2k$ on place $k$ blocs de ce type sur la diagonale.

Sur $\mathbb{C}$, l'argument tombe : $A=iI_n$ convient pour tout $n$.

## Erreurs fréquentes
- Écrire $\det(-I_n)=-1$ pour tout $n$.
