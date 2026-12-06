---
id: listes-arrangements-qcm-1
notions: [listes-arrangements]
geste: appliquer
difficulte: 1
duree: 2
confusions: [ordre-ou-pas-ordre, avec-ou-sans-remise]
origine: lemme
relecture: a-relire
---

## Question
Combien existe-t-il de codes à $4$ chiffres (de $0$ à $9$) dont les $4$ chiffres sont deux à deux distincts ?

## Choix
- [ ] $10^4=10\,000$
  > Faux : c'est le nombre de codes à $4$ chiffres sans contrainte, répétitions comprises.
- [x] $10\times 9\times 8\times 7=5040$
  > Juste : un code est une liste ordonnée de $4$ chiffres distincts, soit un arrangement : $A_{10}^4=5040$.
- [ ] $\binom{10}{4}=210$
  > Faux : $\binom{10}{4}$ compte les **ensembles** de $4$ chiffres ; or $1234$ et $4321$ sont deux codes différents. Il faut multiplier par $4!$.
- [ ] $4^{10}$
  > Faux : ce serait le nombre de listes de $10$ éléments pris dans un ensemble à $4$ éléments ; les rôles sont inversés.
