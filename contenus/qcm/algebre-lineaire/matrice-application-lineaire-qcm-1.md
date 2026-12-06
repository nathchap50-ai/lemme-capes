---
id: matrice-application-lineaire-qcm-1
notions: [matrice-application-lineaire]
geste: appliquer
difficulte: 1
duree: 2
confusions: [lignes-colonnes-matrice]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la matrice, dans les bases canoniques, de $f:\mathbb{R}^2\to\mathbb{R}^3$, $(x,y)\mapsto(x+2y,\ 3x,\ y)$ ?

## Choix
- [x] $\begin{pmatrix}1&2\\3&0\\0&1\end{pmatrix}$
  > Juste : $f(1,0)=(1,3,0)$ et $f(0,1)=(2,0,1)$ forment les deux colonnes.
- [ ] $\begin{pmatrix}1&3&0\\2&0&1\end{pmatrix}$
  > Faux : c'est la transposée ; les images ont été rangées en lignes. Le format $2\times 3$ ne convient pas pour une application de $\mathbb{R}^2$ dans $\mathbb{R}^3$.
- [ ] $\begin{pmatrix}1&2&0\\3&0&0\\0&1&0\end{pmatrix}$
  > Faux : l'espace de départ est de dimension $2$, la matrice a deux colonnes.
- [ ] $\begin{pmatrix}1&2\\0&3\\1&0\end{pmatrix}$
  > Faux : la deuxième ligne doit donner $3x$, soit les coefficients $3$ et $0$.
