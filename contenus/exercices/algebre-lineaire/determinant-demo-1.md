---
id: determinant-demo-1
type: demonstration
titre: "Antisymétrique de taille impaire"
notions: [determinant, transposition]
geste: rediger-preuve
difficulte: 1
duree: 8
profils: []
confusions: [det-homogeneite]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n$ impair et $A\in\mathcal{M}_n(\mathbb{R})$ antisymétrique ($A^{\top}=-A$). Montre que $A$ n'est pas inversible. Le résultat subsiste-t-il pour $n$ pair ?

## Indices
1. Calcule $\det(A^{\top})$ de deux façons.
2. Pour $n=2$, essaie $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

## Étape clé
$\det(-A)=(-1)^n\det A$, et $(-1)^n=-1$ pour $n$ impair.

## Corrigé
On a $\det A=\det(A^{\top})=\det(-A)=(-1)^n\det A=-\det A$, donc $2\det A=0$ et $\det A=0$ : $A$ n'est pas inversible.

**Pour $n$ pair**, le résultat tombe : $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ est antisymétrique et $\det A=0\cdot 0-(-1)\cdot 1=1\neq 0$.

## Erreurs fréquentes
- Écrire $\det(-A)=-\det A$ sans exposant : l'argument « marcherait » alors pour tout $n$, ce qui est faux.
