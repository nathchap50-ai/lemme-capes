---
id: puissances-matrices-calcul-2
type: calcul
titre: "Une suite récurrente d'ordre 2 sous forme matricielle"
notions: [puissances-matrices]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'u_m=\frac{2^m-(-1)^m}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_m)$ définie par $u_0=0$, $u_1=1$ et $u_{m+2}=u_{m+1}+2u_m$ pour $m\in\mathbb{N}$. On pose $U_m=\begin{pmatrix}u_m\\u_{m+1}\end{pmatrix}$.
1. Trouve $A\in\mathcal{M}_2(\mathbb{R})$ telle que $U_{m+1}=AU_m$.
2. Diagonalise $A$ et en déduire $u_m$ en fonction de $m$.

## Indices
1. La première ligne de $A$ recopie $u_{m+1}$, la seconde calcule $u_{m+2}$.
2. $\chi_A=X^2-X-2$.
3. Il suffit de connaître la première coordonnée de $A^mU_0$.

## Étape clé
Diagonaliser $A=\begin{pmatrix}0&1\\2&1\end{pmatrix}$ : valeurs propres $2$ et $-1$, vecteurs propres $(1,2)$ et $(1,-1)$.

## Corrigé
**1.** $A=\begin{pmatrix}0&1\\2&1\end{pmatrix}$ : $AU_m=\begin{pmatrix}u_{m+1}\\2u_m+u_{m+1}\end{pmatrix}=U_{m+1}$. Donc $U_m=A^mU_0$.

**2.** $\chi_A=X^2-X-2=(X-2)(X+1)$. $A(1,2)^{\top}=(2,4)^{\top}$ et $A(1,-1)^{\top}=(-1,1)^{\top}$. Avec $P=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$, $D=\operatorname{diag}(2,-1)$ : $A=PDP^{-1}$.

Plutôt que de calculer $A^m$ entièrement, on décompose $U_0=(0,1)^{\top}$ sur les vecteurs propres : $(0,1)=\frac13(1,2)-\frac13(1,-1)$. Donc
$$
U_m=A^mU_0=\frac{2^m}{3}\begin{pmatrix}1\\2\end{pmatrix}-\frac{(-1)^m}{3}\begin{pmatrix}1\\-1\end{pmatrix},\qquad u_m=\frac{2^m-(-1)^m}{3}.
$$
**Contrôles.** $u_0=0$, $u_1=\frac{2+1}{3}=1$, $u_2=\frac{4-1}{3}=1=u_1+2u_0$, $u_3=\frac{8+1}{3}=3=u_2+2u_1$.

## Erreurs fréquentes
- Écrire la seconde ligne de $A$ sous la forme $(1,2)$ : l'ordre des coefficients suit celui de $U_m=(u_m,u_{m+1})$.
