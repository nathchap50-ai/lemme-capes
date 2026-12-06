---
id: loi-de-poisson-qcm-2
notions: [loi-de-poisson, variables-independantes]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
$X\sim\mathcal{P}(2)$ et $Y\sim\mathcal{P}(3)$ sont indépendantes. Quelles affirmations sont vraies ?

## Choix
- [x] $X+Y$ suit la loi de Poisson de paramètre $5$.
  > Juste : la somme de deux variables de Poisson **indépendantes** suit la loi de Poisson de paramètre la somme des paramètres.
- [x] $P(X+Y=0)=e^{-5}$.
  > Juste : $P(X+Y=0)=P(X=0)P(Y=0)=e^{-2}e^{-3}$ par indépendance.
- [ ] $X+Y$ suit la loi de Poisson de paramètre $6$.
  > Faux : les paramètres s'additionnent, ils ne se multiplient pas.
- [ ] $X-Y$ suit une loi de Poisson.
  > Faux : $X-Y$ peut prendre des valeurs négatives, par exemple $P(X-Y=-1)\geq P(X=0)P(Y=1)>0$.
