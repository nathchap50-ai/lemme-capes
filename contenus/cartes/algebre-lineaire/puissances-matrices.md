---
notions: [puissances-matrices]
origine: lemme
relecture: a-relire
---

## Puissances d'une matrice diagonalisable {#diagonalisation}
Si $A=PDP^{-1}$, alors $A^k=PD^kP^{-1}$, et $D^k$ s'obtient en élevant les coefficients diagonaux à la puissance $k$.

## Binôme de Newton pour les matrices {#newton}
Si $AB=BA$, alors $(A+B)^k=\sum_{j=0}^{k}\binom{k}{j}A^{k-j}B^j$. Typiquement $A=\lambda I_n+N$ avec $N$ nilpotente.

## Puissances de $\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$ {#jordan}
$\begin{pmatrix}\lambda^k&k\lambda^{k-1}\\0&\lambda^k\end{pmatrix}$ pour $k\geq 1$ (binôme avec $N=E_{12}$, $N^2=0$).

## Suite récurrente $U_{m+1}=AU_m$ {#recurrence}
$U_m=A^mU_0$ pour tout $m\in\mathbb{N}$.

## Suite récurrente $U_{m+1}=AU_m+B$ {#affine}
Si $I_n-A$ est inversible, $C=(I_n-A)^{-1}B$ vérifie $C=AC+B$, et $U_m-C=A^m(U_0-C)$.

## Un contrôle à faire systématiquement {#controle}
Vérifier la formule obtenue pour $k=0$ (on doit trouver $I_n$) et pour $k=1$ (on doit trouver $A$).
