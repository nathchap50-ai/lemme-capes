---
id: esperance-qcm-3
notions: [esperance]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [linearite-exige-independance, esperance-de-fonction]
origine: lemme
relecture: a-relire
---

## Question
Soient $X$ et $Y$ deux variables aléatoires sur un univers fini, **sans hypothèse d'indépendance**. Quelles égalités ou inégalités sont toujours vraies ?

## Choix
- [x] $E(X+Y)=E(X)+E(Y)$
  > Juste : la linéarité de l'espérance ne demande aucune hypothèse.
- [ ] $E(XY)=E(X)E(Y)$
  > Faux : avec $X$ uniforme sur $\{-1,1\}$ et $Y=X$, $E(XY)=E(X^2)=1$ alors que $E(X)E(Y)=0$.
- [x] $E(X^2)\geq E(X)^2$
  > Juste : la différence vaut $V(X)\geq 0$.
- [ ] $E\left(\frac1X\right)=\frac{1}{E(X)}$ si $X$ ne s'annule pas.
  > Faux : pour $X$ uniforme sur $\{1,3\}$, $E\left(\frac1X\right)=\frac12\left(1+\frac13\right)=\frac23$ et $\frac{1}{E(X)}=\frac12$.
