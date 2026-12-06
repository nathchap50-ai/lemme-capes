---
id: calcul-determinants-qcm-1
notions: [calcul-determinants]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\det\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$ ?

## Choix
- [x] $0$
  > Juste : $L_3-L_2=L_2-L_1=(3,3,3)$, donc $L_1-2L_2+L_3=0$ : les lignes sont liées.
- [ ] $-3$
  > Faux : c'est une erreur de signe dans la règle de Sarrus ; les six termes donnent $45+84+96-105-48-72=0$.
- [ ] $45$
  > Faux : c'est seulement le produit des coefficients diagonaux, qui ne donne le déterminant que pour une matrice triangulaire.
- [ ] $9$
  > Faux : le déterminant ne s'obtient pas à partir de la trace ($1+5+9=15$) ni d'un coefficient isolé.
