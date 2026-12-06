---
id: matrices-inversibles-demo-1
type: demonstration
titre: "I − N pour N nilpotente"
notions: [matrices-inversibles]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $N\in\mathcal{M}_n(\mathbb{K})$ et $p\geq 1$ tel que $N^p=0$. Montre que $I_n-N$ est inversible et que
$$
(I_n-N)^{-1}=I_n+N+N^2+\dots+N^{p-1}.
$$
Application : calcule l'inverse de $\begin{pmatrix}1&a&b\\0&1&c\\0&0&1\end{pmatrix}$.

## Indices
1. Pense à l'identité $(1-x)(1+x+\dots+x^{p-1})=1-x^p$.
2. Développe $(I_n-N)(I_n+N+\dots+N^{p-1})$ : la somme est télescopique.
3. Pour l'application, écris la matrice sous la forme $I_3-N$.

## Étape clé
La somme télescopique $\sum_{k=0}^{p-1}N^k-\sum_{k=1}^{p}N^k=I_n-N^p$.

## Corrigé
Posons $S=\sum_{k=0}^{p-1}N^k$. Comme $I_n$ et $N$ commutent,
$$
(I_n-N)S=\sum_{k=0}^{p-1}N^k-\sum_{k=1}^{p}N^k=I_n-N^p=I_n,
$$
et de même $S(I_n-N)=I_n$. Donc $I_n-N$ est inversible d'inverse $S$.

**Application.** $M=I_3-N$ avec $N=\begin{pmatrix}0&-a&-b\\0&0&-c\\0&0&0\end{pmatrix}$, et $N^3=0$ (triangulaire stricte de taille $3$). On calcule $N^2=\begin{pmatrix}0&0&ac\\0&0&0\\0&0&0\end{pmatrix}$ (coefficient $(1,3)$ : $(-a)(-c)=ac$). Donc
$$
M^{-1}=I_3+N+N^2=\begin{pmatrix}1&-a&ac-b\\0&1&-c\\0&0&1\end{pmatrix}.
$$
Vérification du coefficient $(1,3)$ de $MM^{-1}$ : $1\cdot(ac-b)+a\cdot(-c)+b\cdot 1=0$.

## Erreurs fréquentes
- Oublier de vérifier la commutation, qui justifie le calcul (ici $I_n$ commute avec tout).
- Arrêter la somme à $N^p$ au lieu de $N^{p-1}$ (sans conséquence, puisque $N^p=0$, mais signe d'une confusion).
