---
id: loi-binomiale-qcm-2
notions: [loi-binomiale]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [binomiale-sans-justification, avec-ou-sans-remise]
origine: lemme
relecture: a-relire
---

## Question
Dans quelles situations la variable $X$ suit-elle une loi binomiale ?

## Choix
- [x] $X$ est le nombre de $6$ obtenus en $10$ lancers indépendants d'un dé équilibré.
  > Juste : $10$ épreuves indépendantes, chacune de succès « obtenir $6$ » avec probabilité $\frac16$ : $X\sim\mathcal{B}\left(10,\frac16\right)$.
- [ ] $X$ est le nombre de boules rouges obtenues en tirant $5$ boules sans remise dans une urne de $10$ rouges et $10$ noires.
  > Faux : sans remise, les tirages ne sont pas indépendants ; $X$ suit une loi hypergéométrique.
- [ ] $X$ est le nombre de lancers d'un dé nécessaires pour obtenir le premier $6$.
  > Faux : le nombre d'épreuves n'est pas fixé ; $X$ suit la loi géométrique $\mathcal{G}\left(\frac16\right)$.
- [x] $X$ est le nombre de filles parmi $20$ naissances, supposées indépendantes, chacune donnant une fille avec probabilité $0{,}49$.
  > Juste : $X\sim\mathcal{B}(20;\,0{,}49)$, sous les hypothèses de modélisation énoncées.
