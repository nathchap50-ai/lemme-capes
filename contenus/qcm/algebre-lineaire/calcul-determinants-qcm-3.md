---
id: calcul-determinants-qcm-3
notions: [calcul-determinants]
geste: appliquer
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\det\begin{pmatrix}1&1&1\\1&2&3\\1&4&9\end{pmatrix}$ ?

## Choix
- [x] $2$
  > Juste : c'est un déterminant de Vandermonde en $1,2,3$ : $(2-1)(3-1)(3-2)=2$.
- [ ] $6$
  > Faux : $6=1\cdot 2\cdot 3$ ne correspond pas à la formule, qui porte sur les différences.
- [ ] $0$
  > Faux : les nombres $1,2,3$ sont deux à deux distincts, le déterminant est non nul.
- [ ] $-2$
  > Faux : avec la convention $\prod_{i<j}(x_j-x_i)$, tous les facteurs sont positifs ici.
