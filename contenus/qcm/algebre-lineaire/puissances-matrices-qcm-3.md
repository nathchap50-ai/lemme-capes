---
id: puissances-matrices-qcm-3
notions: [puissances-matrices]
geste: appliquer
difficulte: 2
duree: 3
confusions: [commutativite-matrices]
origine: lemme
relecture: a-relire
---

## Question
Pour $n\geq 1$, que vaut $\begin{pmatrix}2&1\\0&2\end{pmatrix}^n$ ?

## Choix
- [x] $\begin{pmatrix}2^n&n2^{n-1}\\0&2^n\end{pmatrix}$
  > Juste : $A=2I_2+N$ avec $N=E_{12}$, $N^2=0$, et $2I_2$ commute avec $N$ : $A^n=2^nI_2+n2^{n-1}N$.
- [ ] $\begin{pmatrix}2^n&1\\0&2^n\end{pmatrix}$
  > Faux : pour $n=2$, $A^2=\begin{pmatrix}4&4\\0&4\end{pmatrix}$.
- [ ] $\begin{pmatrix}2^n&n\\0&2^n\end{pmatrix}$
  > Faux : il manque le facteur $2^{n-1}$ venant du binôme.
- [ ] $\begin{pmatrix}2^n&2^n\\0&2^n\end{pmatrix}$
  > Faux : pour $n=1$, on doit retrouver $A$, dont le coefficient en haut à droite vaut $1$.
