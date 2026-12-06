---
id: changement-de-base-qcm-1
notions: [changement-de-base]
geste: rappeler
difficulte: 1
duree: 2
confusions: [coordonnees-sens-passage]
origine: lemme
relecture: a-relire
---

## Question
Soit $P$ la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$, et $X$, $X'$ les colonnes de coordonnées d'un même vecteur dans $\mathcal{B}$ et $\mathcal{B}'$. Quelle relation est juste ?

## Choix
- [x] $X=PX'$
  > Juste : si $x=\sum_jx'_je'_j$, en remplaçant chaque $e'_j$ par ses coordonnées dans $\mathcal{B}$ (colonne $j$ de $P$), on obtient $X=PX'$.
- [ ] $X'=PX$
  > Faux : c'est $X'=P^{-1}X$. La matrice de passage exprime le nouveau dans l'ancien.
- [ ] $X=P^{-1}X'$
  > Faux : on a inversé le rôle de $P$.
- [ ] $X=X'$
  > Faux : les coordonnées dépendent de la base, sauf si $P=I_n$.
