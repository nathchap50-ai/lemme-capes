---
id: matrice-application-lineaire-qcm-3
notions: [matrice-application-lineaire]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $f\in\mathcal{L}(E,F)$ et $g\in\mathcal{L}(F,G)$, de matrices $A$ et $B$ dans des bases $\mathcal{B}$, $\mathcal{C}$, $\mathcal{D}$ fixées. Quelle est la matrice de $g\circ f$ dans les bases $\mathcal{B}$ et $\mathcal{D}$ ?

## Choix
- [x] $BA$
  > Juste : on applique d'abord $f$ (matrice $A$), puis $g$ : $Z=B(AX)=(BA)X$.
- [ ] $AB$
  > Faux : l'ordre du produit suit celui de la composition. Le produit $AB$ n'est d'ailleurs pas toujours défini.
- [ ] $A+B$
  > Faux : la somme correspond à $f+g$, quand elle a un sens.
- [ ] $A^{\top}B^{\top}$
  > Faux : c'est la transposée de $BA$, pas $BA$.
