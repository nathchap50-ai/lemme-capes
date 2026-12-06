---
id: transposition-qcm-1
notions: [transposition]
geste: rappeler
difficulte: 1
duree: 2
confusions: [transposee-produit-ordre]
origine: lemme
relecture: a-relire
---

## Question
Soient $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$. Que vaut $(AB)^{\top}$ ?

## Choix
- [x] $B^{\top}A^{\top}$
  > Juste : $\big((AB)^{\top}\big)_{ij}=(AB)_{ji}=\sum_k a_{jk}b_{ki}=\sum_k(B^{\top})_{ik}(A^{\top})_{kj}$.
- [ ] $A^{\top}B^{\top}$
  > Faux : ce produit d'une matrice $p\times n$ par une matrice $q\times p$ n'est même pas défini si $n\neq q$.
- [ ] $AB$
  > Faux : $(AB)^{\top}$ est de taille $q\times n$, et $AB$ de taille $n\times q$.
- [ ] $BA$
  > Faux : le produit $BA$ n'est pas défini en général, et il faut transposer les facteurs.
