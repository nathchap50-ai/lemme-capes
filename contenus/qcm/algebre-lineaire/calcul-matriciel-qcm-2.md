---
id: calcul-matriciel-qcm-2
notions: [calcul-matriciel]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [commutativite-matrices]
origine: lemme
relecture: a-relire
---

## Question
Quelles égalités sont vraies pour **toutes** matrices $A,B\in\mathcal{M}_n(\mathbb{K})$ ?

## Choix
- [ ] $(A+B)^2=A^2+2AB+B^2$
  > Faux : $(A+B)^2=A^2+AB+BA+B^2$, et $AB\neq BA$ en général.
- [ ] $A^2-B^2=(A-B)(A+B)$
  > Faux : le membre de droite vaut $A^2+AB-BA-B^2$.
- [x] $(A+B)(A-B)=A^2-AB+BA-B^2$
  > Juste : on développe en respectant l'ordre des facteurs.
- [x] $(A+I_n)^2=A^2+2A+I_n$
  > Juste : $A$ et $I_n$ commutent, donc la formule usuelle s'applique.
