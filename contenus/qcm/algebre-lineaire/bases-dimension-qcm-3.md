---
id: bases-dimension-qcm-3
notions: [bases-dimension]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la dimension de $S=\{(x,y,z,t)\in\mathbb{R}^4,\ x+y+z+t=0 \text{ et } x-y=0\}$ ?

## Choix
- [ ] $1$
  > Faux : on a deux équations indépendantes, et $4-2=2$.
- [x] $2$
  > Juste : $y=x$ et $t=-2x-z$, donc $S=\{(x,x,z,-2x-z)\}=\operatorname{Vect}\big((1,1,0,-2),(0,0,1,-1)\big)$, et ces deux vecteurs ne sont pas colinéaires.
- [ ] $3$
  > Faux : ce serait la dimension d'un hyperplan, défini par une seule équation.
- [ ] $4$
  > Faux : $(1,0,0,0)\notin S$, donc $S\neq\mathbb{R}^4$.
