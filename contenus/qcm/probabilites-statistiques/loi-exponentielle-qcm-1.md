---
id: loi-exponentielle-qcm-1
notions: [loi-exponentielle]
geste: rappeler
difficulte: 1
duree: 2
confusions: [exponentielle-parametre-moyenne]
origine: lemme
relecture: a-relire
---

## Question
La durée de vie $X$ d'un composant, en heures, suit une loi exponentielle ; sa durée de vie moyenne est $1000$ heures. Quelles affirmations sont vraies ?

## Choix
- [x] Le paramètre de la loi est $\lambda=0{,}001$.
  > Juste : $E(X)=\frac1\lambda=1000$.
- [ ] Le paramètre de la loi est $\lambda=1000$.
  > Faux : c'est l'espérance qui vaut $1000$ ; le paramètre est son inverse.
- [x] $P(X>1000)=e^{-1}$.
  > Juste : $P(X>x)=e^{-\lambda x}=e^{-0{,}001\times 1000}$, soit environ $0{,}37$.
- [ ] $V(X)=1000$.
  > Faux : $V(X)=\frac{1}{\lambda^2}=10^6$, et $\sigma(X)=1000$.
