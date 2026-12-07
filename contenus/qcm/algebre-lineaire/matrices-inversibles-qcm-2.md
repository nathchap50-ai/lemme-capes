---
id: matrices-inversibles-qcm-2
notions: [matrices-inversibles]
geste: rappeler
difficulte: 1
duree: 2
confusions: [inverse-produit-ordre, somme-inversibles]
origine: lemme
relecture: a-relire
---

## Question
Soient $A,B\in GL_n(\mathbb{K})$. Quelles affirmations sont vraies ?

## Choix
- [x] $AB$ est inversible et $(AB)^{-1}=B^{-1}A^{-1}$.
  > Juste : $(AB)(B^{-1}A^{-1})=AIA^{-1}=I_n$.
- [ ] $(AB)^{-1}=A^{-1}B^{-1}$.
  > Faux en général : l'ordre doit être inversé. L'égalité a lieu si $A$ et $B$ commutent.
- [ ] $A+B$ est inversible.
  > Faux : $B=-A$ donne $A+B=0$.
- [x] $A^2$ est inversible et $(A^2)^{-1}=(A^{-1})^2$.
  > Juste : $A^2(A^{-1})^2=A(AA^{-1})A^{-1}=AA^{-1}=I_n$.
