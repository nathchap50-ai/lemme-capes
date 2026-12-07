---
id: noyau-image-qcm-1
notions: [noyau-image]
geste: appliquer
difficulte: 1
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f:\mathbb{R}^3\to\mathbb{R}^2$, $(x,y,z)\mapsto(x+y,\ y+z)$. Que vaut $\operatorname{Ker} f$ ?

## Choix
- [x] $\operatorname{Vect}\big((1,-1,1)\big)$
  > Juste : $x+y=0$ et $y+z=0$ donnent $x=-y$, $z=-y$, soit $(x,y,z)=-y(1,-1,1)$.
- [ ] $\{(0,0,0)\}$
  > Faux : $f(1,-1,1)=(0,0)$. D'ailleurs une application linéaire de $\mathbb{R}^3$ dans $\mathbb{R}^2$ n'est jamais injective : les images des trois vecteurs de base forment une famille liée de $\mathbb{R}^2$, et une relation non triviale entre elles fournit un vecteur non nul du noyau.
- [ ] $\operatorname{Vect}\big((1,1,1)\big)$
  > Faux : $f(1,1,1)=(2,2)\neq(0,0)$.
- [ ] $\mathbb{R}^2$
  > Faux : le noyau est une partie de l'espace de départ $\mathbb{R}^3$.
