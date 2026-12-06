---
id: derivees-partielles-gradient-qcm-2
notions: [derivees-partielles-gradient]
geste: appliquer
difficulte: 1
duree: 3
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x,y) = x^2y$. Quelle est une équation du plan tangent au graphe de $f$ au point $(1, 2, 2)$ ?

## Choix
- [x] $z = 4x + y - 4$
  > Juste : $\partial_1 f(x,y) = 2xy$ et $\partial_2 f(x,y) = x^2$, donc $\nabla f(1,2) = (4,1)$ et $z = 2 + 4(x-1) + (y-2) = 4x + y - 4$. Le point $(1,2,2)$ vérifie bien $4 + 2 - 4 = 2$.
- [ ] $z = 4x + y$
  > Faux : on a oublié $f(a)$ et les décalages. Le point de contact $(1,2,2)$ ne vérifie pas cette équation ($4+2 \neq 2$).
- [ ] $z = 2 + 2(x-1) + (y-2)$
  > Faux : $\partial_1 f(1,2) = 2 \times 1 \times 2 = 4$, pas $2$ ; l'erreur vient de l'oubli du facteur $y$ en dérivant $x^2y$ par rapport à $x$.
- [ ] $4(x-1) + (y-2) = 0$
  > Faux : c'est la tangente en $(1,2)$ à la ligne de niveau $x^2y = 2$, une droite du plan, pas le plan tangent au graphe.
