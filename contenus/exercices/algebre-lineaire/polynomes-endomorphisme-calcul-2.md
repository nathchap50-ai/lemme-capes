---
id: polynomes-endomorphisme-calcul-2
type: calcul
titre: "Puissances par division euclidienne"
notions: [polynomes-endomorphisme]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [terme-constant-scalaire]
reponse: 'A^n=(2^n-1)A+(2-2^n)I_n'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A\in\mathcal{M}_n(\mathbb{R})$ telle que $A^2=3A-2I_n$.
1. Pour $k\in\mathbb{N}$, détermine le reste de la division euclidienne de $X^k$ par $(X-1)(X-2)$.
2. En déduire $A^k$ en fonction de $A$, $I_n$ et $k$.
3. Vérifie le résultat sur $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$.

## Indices
1. Le reste est de degré au plus $1$ : $R_k=a_kX+b_k$.
2. Évalue $X^k=Q_k(X)(X-1)(X-2)+a_kX+b_k$ en $1$ et en $2$.

## Étape clé
$a_k+b_k=1$ et $2a_k+b_k=2^k$.

## Corrigé
**1.** $X^k=Q_k(X)(X-1)(X-2)+a_kX+b_k$. En $X=1$ : $1=a_k+b_k$. En $X=2$ : $2^k=2a_k+b_k$. Donc $a_k=2^k-1$ et $b_k=2-2^k$.

**2.** $P=(X-1)(X-2)=X^2-3X+2$ annule $A$. En évaluant en $A$ :
$$
A^k=Q_k(A)P(A)+a_kA+b_kI_n=(2^k-1)A+(2-2^k)I_n.
$$
Contrôles : $k=0$ donne $I_n$, $k=1$ donne $A$, $k=2$ donne $3A-2I_n$.

**3.** $A^2=\begin{pmatrix}1&3\\0&4\end{pmatrix}=3A-2I_2$. La formule donne $A^k=\begin{pmatrix}2^k-1+2-2^k&2^k-1\\0&2(2^k-1)+2-2^k\end{pmatrix}=\begin{pmatrix}1&2^k-1\\0&2^k\end{pmatrix}$, ce que l'on retrouve par diagonalisation.

## Erreurs fréquentes
- Oublier $I_n$ devant $b_k$.
