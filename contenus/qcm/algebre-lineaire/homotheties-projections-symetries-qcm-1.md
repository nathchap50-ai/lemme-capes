---
id: homotheties-projections-symetries-qcm-1
notions: [homotheties-projections-symetries]
geste: appliquer
difficulte: 2
duree: 3
confusions: [projection-orthogonale-par-defaut]
origine: lemme
relecture: a-relire
---

## Question
Soit $p:\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(x-y,\ 0)$. Quelle description est correcte ?

## Choix
- [x] $p$ est la projection sur $\operatorname{Vect}\big((1,0)\big)$ parallèlement à $\operatorname{Vect}\big((1,1)\big)$.
  > Juste : $p(p(x,y))=p(x-y,0)=(x-y,0)$, donc $p\circ p=p$ ; $\operatorname{Im} p=\operatorname{Vect}\big((1,0)\big)$ et $\operatorname{Ker} p=\{x=y\}=\operatorname{Vect}\big((1,1)\big)$.
- [ ] $p$ est la projection orthogonale sur l'axe des abscisses.
  > Faux : celle-ci est $(x,y)\mapsto(x,0)$ ; ici le noyau est la droite $x=y$, qui n'est pas orthogonale à l'axe.
- [ ] $p$ est la projection sur $\operatorname{Vect}\big((1,1)\big)$ parallèlement à $\operatorname{Vect}\big((1,0)\big)$.
  > Faux : on a échangé image et noyau.
- [ ] $p$ n'est pas une projection.
  > Faux : $p\circ p=p$.
