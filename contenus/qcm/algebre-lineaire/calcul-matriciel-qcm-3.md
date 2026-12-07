---
id: calcul-matriciel-qcm-3
notions: [calcul-matriciel]
geste: rappeler
difficulte: 2
duree: 2
confusions: [produit-nul-facteur-nul]
origine: lemme
relecture: a-relire
---

## Question
Soient $A,B,C\in\mathcal{M}_n(\mathbb{K})$, $n\geq 2$. Quelles implications sont vraies ?

## Choix
- [ ] $AB=0\implies A=0$ ou $B=0$.
  > Faux : $E_{11}E_{22}=0$ avec $E_{11}\neq 0$ et $E_{22}\neq 0$.
- [ ] $A^2=0\implies A=0$.
  > Faux : $E_{12}^2=0$.
- [x] $AB=AC$ et $A=\lambda I_n$ avec $\lambda\neq 0\implies B=C$.
  > Juste : $\lambda B=\lambda C$, et l'on divise par $\lambda\neq 0$. (Plus généralement, on peut simplifier par une matrice inversible.)
- [ ] $AB=AC$ et $A\neq 0\implies B=C$.
  > Faux : $E_{11}E_{21}=0=E_{11}\cdot 0$ alors que $E_{21}\neq 0$.
