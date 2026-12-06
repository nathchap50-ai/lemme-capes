---
id: edo-lineaire-ordre-1-qcm-3
notions: [edo-lineaire-ordre-1]
geste: appliquer
difficulte: 1
duree: 2
confusions: [conditions-initiales-avant-solution-particuliere]
origine: lemme
relecture: a-relire
---

## Question
Un corps à $80$ °C refroidit dans une pièce à $20$ °C. Sa température $\theta$ (en °C) en fonction du temps $t$ (en minutes) vérifie $\theta' = -0{,}1\,(\theta - 20)$ et $\theta(0) = 80$. Que vaut $\theta(t)$ ?

## Choix
- [x] $20 + 60e^{-0{,}1t}$
  > Juste : $\theta' = -0{,}1\theta + 2$ a pour solution constante $20$, donc $\theta(t) = 20 + Ce^{-0{,}1t}$, et $\theta(0) = 80$ donne $C = 60$.
- [ ] $80e^{-0{,}1t}$
  > Faux : c'est la solution de $\theta' = -0{,}1\theta$. Elle tend vers $0$ °C, pas vers la température de la pièce.
- [ ] $20 + 80e^{-0{,}1t}$
  > Faux : cette fonction vaut $100$ en $t = 0$. La constante se détermine **après** avoir ajouté la solution particulière.
- [ ] $60 + 20e^{-0{,}1t}$
  > Faux : sa limite est $60$, et elle ne vérifie pas l'équation : $\theta' = -2e^{-0{,}1t}$ alors que $-0{,}1(\theta - 20) = -4 - 2e^{-0{,}1t}$.
