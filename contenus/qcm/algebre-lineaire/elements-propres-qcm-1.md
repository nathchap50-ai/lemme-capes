---
id: elements-propres-qcm-1
notions: [elements-propres]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles sont les valeurs propres de $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$, et un vecteur propre associé à $3$ ?

## Choix
- [x] $2$ et $3$ ; $(1,1)$ est vecteur propre pour $3$.
  > Juste : $A$ est triangulaire ; $A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}$.
- [ ] $2$ et $3$ ; $(0,1)$ est vecteur propre pour $3$.
  > Faux : $A\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}1\\3\end{pmatrix}$, qui n'est pas colinéaire à $(0,1)$.
- [ ] $2$, $1$ et $3$.
  > Faux : une matrice de taille $2$ a au plus deux valeurs propres ; le coefficient $1$ hors diagonale n'en est pas une.
- [ ] $5$ et $6$.
  > Faux : $5=2+3$ et $6=2\times 3$ sont la trace et le déterminant de $A$, pas ses valeurs propres ; par exemple $A-5I_2$ est inversible.
