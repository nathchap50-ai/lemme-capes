---
id: esperance-qcm-2
notions: [esperance]
geste: appliquer
difficulte: 1
duree: 2
confusions: [esperance-de-fonction]
origine: lemme
relecture: a-relire
---

## Question
Une variable aléatoire finie $X$ vérifie $E(X)=2$. Quelles affirmations sont vraies ?

## Choix
- [x] $E(3X-5)=1$.
  > Juste : par linéarité, $E(3X-5)=3E(X)-5=1$.
- [ ] $E(X^2)=4$.
  > Faux : en général $E(X^2)\neq E(X)^2$ ; on a $E(X^2)=V(X)+4\geq 4$, avec égalité seulement si $X$ est constante.
- [ ] $X$ prend la valeur $2$ avec une probabilité non nulle.
  > Faux : si $X$ vaut $1$ ou $3$ avec probabilité $\frac12$ chacun, $E(X)=2$ mais $P(X=2)=0$.
- [x] $E(X-2)=0$.
  > Juste : $E(X-2)=E(X)-2=0$ ; la variable $X-E(X)$ est centrée.
