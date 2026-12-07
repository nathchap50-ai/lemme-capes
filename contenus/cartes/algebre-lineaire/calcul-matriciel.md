---
notions: [calcul-matriciel]
origine: lemme
relecture: a-relire
---

## Format et coefficient d'un produit $AB$ {#produit}
Si $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$, alors $AB\in\mathcal{M}_{n,q}(\mathbb{K})$ et $(AB)_{ij}=\sum_{k=1}^{p}a_{ik}b_{kj}$.

## Le produit matriciel est-il commutatif ? {#non-commutatif}
Non : $\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&0\\3&1\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix}$, alors que le produit dans l'autre ordre vaut $\begin{pmatrix}1&2\\3&7\end{pmatrix}$.

## $AB=0$ entraîne-t-il $A=0$ ou $B=0$ ? {#diviseurs-zero}
Non : $E_{12}\neq 0$ et $E_{12}^2=0$.

## Développer $(A+B)^2$ {#carre}
$(A+B)^2=A^2+AB+BA+B^2$ ; on ne peut écrire $2AB$ que si $AB=BA$.

## Produit de deux matrices élémentaires {#eij}
$E_{ij}E_{kl}=\delta_{jk}E_{il}$ : il vaut $E_{il}$ si $j=k$ et $0$ sinon.

## Simplifier $AB=AC$ {#simplifier}
Pas en général : $E_{11}E_{21}=0=E_{11}\cdot 0$ avec $E_{21}\neq 0$. On le peut si $A$ est inversible (multiplier à gauche par $A^{-1}$, voir [[matrices-inversibles]]).
