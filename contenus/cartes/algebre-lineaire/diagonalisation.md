---
notions: [diagonalisation]
origine: lemme
relecture: a-relire
---

## Définition d'un endomorphisme diagonalisable {#definition}
Il existe une base de $E$ formée de vecteurs propres de $f$, c'est-à-dire une base où la matrice de $f$ est diagonale.

## Condition nécessaire et suffisante de diagonalisabilité {#cns}
$\chi_f$ est scindé sur $\mathbb{K}$ et, pour toute valeur propre $\lambda$, $\dim E_\lambda(f)=m(\lambda)$. De façon équivalente, $\sum_\lambda\dim E_\lambda(f)=\dim E$.

## Condition suffisante {#cs}
Si $f$ a $n=\dim E$ valeurs propres deux à deux distinctes, $f$ est diagonalisable. Ce n'est pas nécessaire : $I_n$ est diagonale.

## L'exemple type de matrice non diagonalisable {#non-diag}
$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ : seule valeur propre $1$, de multiplicité $2$, mais $\dim E_1=1$.

## Le corps compte {#corps}
$\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n'est pas diagonalisable sur $\mathbb{R}$ (pas de valeur propre réelle), mais l'est sur $\mathbb{C}$ (valeurs propres $i$ et $-i$ distinctes).

## Écrire $A=PDP^{-1}$ {#ordre}
La $j$-ième colonne de $P$ est un vecteur propre associé au $j$-ième coefficient diagonal de $D$ : même ordre dans $P$ et dans $D$.
