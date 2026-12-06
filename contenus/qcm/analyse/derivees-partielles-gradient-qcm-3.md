---
id: derivees-partielles-gradient-qcm-3
notions: [derivees-partielles-gradient]
geste: appliquer
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [gradient-tangent-ligne-niveau]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x,y) = x^2 + 4y^2$ et $a = (2,1)$, point de l'ellipse $\mathcal{E}$ d'équation $x^2+4y^2 = 8$. Quelles affirmations sont justes ?

## Choix
- [ ] Le vecteur $\nabla f(a)$ dirige la tangente à $\mathcal{E}$ en $a$.
  > Faux : $\nabla f(a) = (4,8)$ est **orthogonal** à la ligne de niveau $\mathcal{E}$ ; il en est un vecteur normal.
- [x] La tangente à $\mathcal{E}$ en $a$ a pour équation $x + 2y = 4$.
  > Juste : $4(x-2) + 8(y-1) = 0$, soit $x + 2y = 4$ après division par $4$. Le point $(2,1)$ la vérifie.
- [x] Parmi les vecteurs unitaires $u$, la dérivée $D_uf(a)$ est maximale pour $u = \frac{1}{\sqrt5}(1,2)$.
  > Juste : c'est la direction de $\nabla f(a) = (4,8) = 4(1,2)$, et le maximum vaut $\|\nabla f(a)\| = 4\sqrt5$.
- [ ] $D_uf(a) = 0$ pour $u = \frac{1}{\sqrt5}(1,2)$.
  > Faux : $D_uf(a) = 0$ pour $u$ tangent à la ligne de niveau, par exemple $u = \frac{1}{\sqrt5}(2,-1)$ : $\langle (4,8),(2,-1)\rangle = 0$.
