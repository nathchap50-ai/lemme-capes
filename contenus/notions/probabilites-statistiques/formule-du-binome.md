---
id: formule-du-binome
titre: "Formule du binôme de Newton"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[combinaisons]]", "[[raisonnement-par-recurrence]]"]
ouvre_sur: []
voir_aussi: ["[[anneaux-corps]]", "[[loi-binomiale]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $A$ un anneau (par exemple $\mathbb{R}$, $\mathbb{C}$ ou $\mathcal{M}_p(\mathbb{K})$), $a,b\in A$ **qui commutent** ($ab=ba$) et $n\in\mathbb{N}$. Alors
$$
(a+b)^n=\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k}.
$$

Preuve par récurrence sur $n$ à l'aide de la relation de Pascal (voir [[combinaisons]]), ou combinatoire : en développant le produit de $n$ facteurs $(a+b)$, le monôme $a^kb^{n-k}$ apparaît autant de fois qu'il y a de façons de choisir les $k$ facteurs dont on prend $a$.

## Conséquences

- $\sum_{k=0}^{n}\binom{n}{k}=2^n$ et, pour $n\geq 1$, $\sum_{k=0}^{n}(-1)^k\binom{n}{k}=0$.
- Pour $p\in[0,1]$, $\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=1$ : les probabilités de la loi binomiale ont pour somme $1$ (voir [[loi-binomiale]]).
- Calcul des puissances de $N+\lambda I_p$ avec $N$ nilpotente, car $I_p$ commute avec toute matrice (voir [[puissances-matrices]]).

## Exemples et contre-exemples

- $(1+x)^5=1+5x+10x^2+10x^3+5x^4+x^5$.
- Contre-exemple sans commutation : $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$. Alors $A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, donc $(A+B)^2=I_2$, alors que $A^2+2AB+B^2=2AB=\begin{pmatrix}2&0\\0&0\end{pmatrix}$.

## Erreurs classiques

- Appliquer la formule à des matrices sans vérifier qu'elles commutent.
- Décaler les exposants (écrire $a^kb^{n-k+1}$) ou faire varier $k$ de $1$ à $n$.
- Dans la récurrence, mal réindexer la somme $\sum_{k=0}^{n}\binom{n}{k}a^{k+1}b^{n-k}$ avant d'appliquer Pascal.

## À l'oral

Leçon 01 (dénombrements), exemple typique de preuve double : par récurrence et par dénombrement. Utile aussi en leçon 26 (puissances de matrices).
