---
id: anneaux-corps-qcm-2
notions: [anneaux-corps]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [binome-sans-commutation]
origine: lemme
relecture: a-relire
---

## Question
Soit $A, B \in \mathcal{M}_2(\mathbb{R})$. À quelle condition a-t-on $(A + B)^2 = A^2 + 2AB + B^2$ ?

## Choix
- [x] Si et seulement si $AB = BA$.
  > Juste : $(A + B)^2 = A^2 + AB + BA + B^2$, et l'égalité équivaut à $BA = AB$.
- [ ] Toujours.
  > Faux : avec $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $AB \neq BA$.
- [ ] Si et seulement si $A = 0$ ou $B = 0$.
  > Faux : c'est suffisant, pas nécessaire ; $A = B = I_2$ convient aussi.
- [ ] Si et seulement si $A$ et $B$ sont inversibles.
  > Faux : l'inversibilité ne garantit pas la commutation, et $A = 0$ convient sans être inversible.
