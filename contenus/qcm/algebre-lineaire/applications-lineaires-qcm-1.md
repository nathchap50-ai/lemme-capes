---
id: applications-lineaires-qcm-1
notions: [applications-lineaires]
geste: appliquer
difficulte: 1
duree: 2
confusions: [affine-donc-lineaire]
origine: lemme
relecture: a-relire
---

## Question
Quelles applications sont linéaires ?

## Choix
- [x] $\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(x+y,\ 2x)$
  > Juste : chaque coordonnée de l'image est une combinaison linéaire de $x$ et $y$.
- [ ] $\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(x+1,\ y)$
  > Faux : l'image de $(0,0)$ est $(1,0)\neq(0,0)$.
- [ ] $\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(xy,\ x)$
  > Faux : l'image de $2\cdot(1,1)$ est $(4,2)$, alors que $2\cdot(1,1)=(2,2)$.
- [x] $\mathcal{C}^1(\mathbb{R},\mathbb{R})\to\mathcal{C}^0(\mathbb{R},\mathbb{R})$, $f\mapsto f'$
  > Juste : $(\lambda f+g)'=\lambda f'+g'$.
- [ ] $\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(|x|,\ y)$
  > Faux : l'image de $(-1)\cdot(1,0)$ est $(1,0)$, et non $-(1,0)$.
