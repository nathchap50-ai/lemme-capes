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
Sur l'espace $\mathcal{P}_2$ des fonctions polynomiales de degré au plus $2$, soit $f$ qui associe à $p$ la fonction $x\mapsto p(x+1)$. Quelle est la matrice de $f$ dans la base $(1,x,x^2)$ ?

## Choix
- [x] $\begin{pmatrix}1&1&1\\0&1&2\\0&0&1\end{pmatrix}$
  > Juste : $f(1)=1$, $f(x)=1+x$, $f(x^2)=1+2x+x^2$ ; leurs coordonnées forment les colonnes.
- [ ] $\begin{pmatrix}1&0&0\\1&1&0\\1&2&1\end{pmatrix}$
  > Faux : c'est la transposée, avec les images rangées en lignes.
- [ ] $\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$
  > Faux : $(x+1)^2=x^2+2x+1$, la troisième colonne est $(1,2,1)$.
- [ ] $I_3$
  > Faux : $f(x)=x+1\neq x$.
