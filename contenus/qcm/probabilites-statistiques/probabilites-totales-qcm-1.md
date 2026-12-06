---
id: probabilites-totales-qcm-1
notions: [probabilites-totales]
geste: appliquer
difficulte: 1
duree: 2
confusions: [probabilites-totales-sans-poids]
origine: lemme
relecture: a-relire
---

## Question
Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $2\,\%$ des non-malades. Quelle est la probabilité qu'une personne prise au hasard ait un test positif ?

## Choix
- [x] $0{,}0297$
  > Juste : $(M,\overline{M})$ est un système complet, donc $P(T)=0{,}01\times 0{,}99+0{,}99\times 0{,}02=0{,}0099+0{,}0198=0{,}0297$.
- [ ] $1{,}01$
  > Faux : $0{,}99+0{,}02$ additionne des probabilités conditionnelles sans les poids $P(M)$ et $P(\overline{M})$ ; un résultat supérieur à $1$ doit alerter.
- [ ] $0{,}0099$
  > Faux : c'est $P(M\cap T)$, qui ne compte que les vrais positifs.
- [ ] $0{,}505$
  > Faux : c'est la moyenne de $0{,}99$ et $0{,}02$, qui suppose $P(M)=P(\overline{M})=\frac12$.
