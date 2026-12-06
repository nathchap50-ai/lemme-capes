---
id: puissances-matrices-qcm-1
notions: [puissances-matrices]
geste: appliquer
difficulte: 1
duree: 2
confusions: [puissance-coefficients]
origine: lemme
relecture: a-relire
---

## Question
Pour $n\in\mathbb{N}$, que vaut $\begin{pmatrix}1&1\\0&1\end{pmatrix}^n$ ?

## Choix
- [x] $\begin{pmatrix}1&n\\0&1\end{pmatrix}$
  > Juste : par récurrence, $\begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.
- [ ] $\begin{pmatrix}1&1\\0&1\end{pmatrix}$
  > Faux : on a élevé chaque coefficient à la puissance $n$.
- [ ] $\begin{pmatrix}1&2^n\\0&1\end{pmatrix}$
  > Faux : pour $n=2$, le produit donne $\begin{pmatrix}1&2\\0&1\end{pmatrix}$, et pour $n=3$, $\begin{pmatrix}1&3\\0&1\end{pmatrix}$.
- [ ] $\begin{pmatrix}1&n\\0&n\end{pmatrix}$
  > Faux : pour $n=0$, on doit retrouver $I_2$.
