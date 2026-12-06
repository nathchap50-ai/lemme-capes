---
id: loi-exponentielle-qcm-2
notions: [loi-exponentielle]
geste: appliquer
difficulte: 2
duree: 2
confusions: [absence-de-memoire-mal-comprise]
origine: lemme
relecture: a-relire
---

## Question
La durée de vie $X$ d'un composant suit la loi $\mathcal{E}(0{,}001)$ (en heures). Le composant fonctionne depuis $500$ heures. Quelle est la probabilité qu'il fonctionne encore au moins $200$ heures de plus ?

## Choix
- [x] $e^{-0{,}2}$
  > Juste : par absence de mémoire, $P_{(X>500)}(X>700)=P(X>200)=e^{-0{,}001\times 200}$.
- [ ] $e^{-0{,}7}$
  > Faux : c'est $P(X>700)$, sans tenir compte de l'information $X>500$.
- [ ] $e^{-0{,}7}-e^{-0{,}5}$
  > Faux : cette quantité est négative ; on cherche un quotient, pas une différence.
- [ ] Une valeur plus petite que $e^{-0{,}2}$, car le composant a vieilli.
  > Faux : la loi exponentielle modélise un composant sans usure ; s'il vieillit, ce modèle n'est pas adapté.
