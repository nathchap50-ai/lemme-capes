---
id: matrice-application-lineaire-qcm-2
notions: [matrice-application-lineaire]
geste: appliquer
difficulte: 2
duree: 3
confusions: [lignes-colonnes-matrice]
origine: lemme
relecture: a-relire
---

## Question
Soit $f:\mathbb{R}_2[X]\to\mathbb{R}_2[X]$, $P\mapsto P(X+1)$. Quelle est sa matrice dans la base $(1,X,X^2)$ ?

## Choix
- [x] $\begin{pmatrix}1&1&1\\0&1&2\\0&0&1\end{pmatrix}$
  > Juste : $f(1)=1$, $f(X)=1+X$, $f(X^2)=1+2X+X^2$ ; leurs coordonnées forment les colonnes.
- [ ] $\begin{pmatrix}1&0&0\\1&1&0\\1&2&1\end{pmatrix}$
  > Faux : c'est la transposée, avec les images rangées en lignes.
- [ ] $\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$
  > Faux : $(X+1)^2=X^2+2X+1$, la troisième colonne est $(1,2,1)$.
- [ ] $I_3$
  > Faux : $f(X)=X+1\neq X$.
