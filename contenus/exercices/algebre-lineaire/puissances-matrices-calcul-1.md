---
id: puissances-matrices-calcul-1
type: calcul
titre: "Puissances par diagonalisation"
notions: [puissances-matrices]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [pdp-puissance]
reponse: '\frac12\begin{pmatrix}3^n+(-1)^n&3^n-(-1)^n\\3^n-(-1)^n&3^n+(-1)^n\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$. Calcule $A^n$ pour $n\in\mathbb{N}$.

## Indices
1. $A\begin{pmatrix}1\\1\end{pmatrix}=3\begin{pmatrix}1\\1\end{pmatrix}$ ; cherche un second vecteur propre.
2. $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ a pour inverse $\frac12P$.

## Étape clé
Écrire $A=PDP^{-1}$ avec $D=\operatorname{diag}(3,-1)$, puis $A^n=PD^nP^{-1}$.

## Corrigé
$A(1,1)^{\top}=(3,3)^{\top}$ et $A(1,-1)^{\top}=(-1,1)^{\top}$ : les valeurs propres sont $3$ et $-1$. Avec $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ et $D=\operatorname{diag}(3,-1)$, on a $A=PDP^{-1}$, donc
$$
A^n=PD^nP^{-1}=\frac12\begin{pmatrix}3^n&(-1)^n\\3^n&-(-1)^n\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac12\begin{pmatrix}3^n+(-1)^n&3^n-(-1)^n\\3^n-(-1)^n&3^n+(-1)^n\end{pmatrix}.
$$
**Contrôles.** $n=0$ : $\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}=I_2$. $n=1$ : $\frac12\begin{pmatrix}2&4\\4&2\end{pmatrix}=A$.

## Erreurs fréquentes
- Écrire $A^n=P^nD^nP^{-n}$.
- Oublier le facteur $\frac12$ de $P^{-1}$ : le contrôle $n=0$ le détecte.
