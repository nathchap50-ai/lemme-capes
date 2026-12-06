---
id: applications-affines-qcm-2
notions: [applications-affines]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [affine-confondue-avec-lineaire]
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces applications de $\mathbb{R}^2$ dans $\mathbb{R}^2$ sont affines ?

## Choix
- [x] $(x,y)\mapsto(x+y,\ 3)$
  > Juste : partie linéaire $(x,y)\mapsto(x+y,0)$, plus la constante $(0,3)$.
- [x] $(x,y)\mapsto(2x+1,\ y-x)$
  > Juste : partie linéaire $(x,y)\mapsto(2x,\ y-x)$.
- [ ] $(x,y)\mapsto(x^2,\ y)$
  > Faux : elle ne conserve pas les milieux ; $(0,0)$ et $(2,0)$ ont pour milieu $(1,0)$, d'image $(1,0)$, alors que le milieu des images est $(2,0)$.
- [ ] $(x,y)\mapsto(xy,\ x)$
  > Faux : le terme $xy$ n'est pas affine ; l'image du milieu de $(0,0)$ et $(2,2)$ est $(1,1)$, et le milieu des images $(0,0)$ et $(4,2)$ est $(2,1)$.
