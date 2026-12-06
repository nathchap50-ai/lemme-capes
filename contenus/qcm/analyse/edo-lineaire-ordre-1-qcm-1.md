---
id: edo-lineaire-ordre-1-qcm-1
notions: [edo-lineaire-ordre-1]
geste: appliquer
difficulte: 1
duree: 2
confusions: [signe-exponentielle-edo]
origine: lemme
relecture: a-relire
---

## Question
Quelles sont les solutions sur $\mathbb{R}$ de l'équation $y' + 3x^2y = 0$ ?

## Choix
- [x] Les fonctions $x \mapsto \lambda e^{-x^3}$, $\lambda \in \mathbb{R}$.
  > Juste : $A(x) = x^3$ est une primitive de $x \mapsto 3x^2$, et les solutions sont les $\lambda e^{-A}$.
- [ ] Les fonctions $x \mapsto \lambda e^{x^3}$, $\lambda \in \mathbb{R}$.
  > Faux : erreur de signe. L'équation s'écrit $y' = -3x^2y$ ; la dérivée de $e^{x^3}$ est $3x^2e^{x^3}$, pas $-3x^2e^{x^3}$.
- [ ] Les fonctions $x \mapsto \lambda e^{-3x^2}$, $\lambda \in \mathbb{R}$.
  > Faux : il faut une primitive de $a$, pas $a$ elle-même. Ce réflexe vient du cas constant $y' = ay$.
- [ ] La seule fonction $x \mapsto e^{-x^3}$.
  > Faux : sans condition initiale, il y a une infinité de solutions (une droite vectorielle).
