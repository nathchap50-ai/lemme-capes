---
id: formule-de-bayes-qcm-2
notions: [formule-de-bayes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [conditionnement-inverse]
origine: lemme
relecture: a-relire
---

## Question
On lance une pièce équilibrée : si pile, on tire une boule dans l'urne $U_1$ ($3$ rouges, $1$ noire) ; si face, dans l'urne $U_2$ ($1$ rouge, $3$ noires). La boule tirée est rouge. Quelle est la probabilité qu'elle vienne de $U_1$ ?

## Choix
- [x] $\frac34$
  > Juste : $P(R)=\frac12\cdot\frac34+\frac12\cdot\frac14=\frac12$, donc $P_R(U_1)=\frac{\frac12\cdot\frac34}{\frac12}=\frac34$.
- [ ] $\frac12$
  > Faux : c'est la probabilité a priori $P(U_1)$ ; l'observation d'une boule rouge modifie cette probabilité.
- [ ] $\frac38$
  > Faux : c'est $P(U_1\cap R)$, qu'il faut diviser par $P(R)=\frac12$.
- [ ] $\frac14$
  > Faux : c'est $P_R(U_2)=1-P_R(U_1)$.
