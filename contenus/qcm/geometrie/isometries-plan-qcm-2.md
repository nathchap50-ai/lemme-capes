---
id: isometries-plan-qcm-2
notions: [isometries-plan]
geste: rappeler
difficulte: 2
duree: 3
confusions: [angle-rotation-sans-orientation]
origine: lemme
relecture: a-relire
---

## Question
Dans une base orthonormée directe $\mathcal{B}$ d'un plan euclidien orienté, $f$ a pour matrice $\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}$. Quelles affirmations sont vraies ?

## Choix
- [x] $f$ est la rotation d'angle $\theta$ avec $\cos\theta=\frac35$ et $\sin\theta=\frac45$.
  > Juste : c'est la matrice $R_\theta$.
- [x] Dans toute autre base orthonormée directe, la matrice de $f$ est la même.
  > Juste : $SO_2(\mathbb{R})$ est commutatif, donc la matrice d'une rotation ne dépend pas de la base orthonormée directe.
- [x] Dans une base orthonormée indirecte, la matrice de $f$ est $\frac15\begin{pmatrix}3&4\\-4&3\end{pmatrix}$.
  > Juste : changer l'orientation change $\theta$ en $-\theta$.
- [ ] $f$ a un vecteur propre réel.
  > Faux : $\sin\theta\neq 0$, et une rotation d'angle non multiple de $\pi$ n'a pas de valeur propre réelle.
