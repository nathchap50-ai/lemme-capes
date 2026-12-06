---
id: espaces-probabilises-finis-qcm-1
notions: [espaces-probabilises-finis]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Un dé est truqué de sorte que la probabilité d'obtenir la face $k$ soit proportionnelle à $k$, pour $k\in\llbracket 1,6\rrbracket$. Quelle est la probabilité d'obtenir un nombre pair ?

## Choix
- [x] $\frac47$
  > Juste : $P(\{k\})=ck$ et $c(1+2+\dots+6)=21c=1$, donc $c=\frac{1}{21}$ et $P(\text{pair})=\frac{2+4+6}{21}=\frac{12}{21}=\frac47$.
- [ ] $\frac12$
  > Faux : c'est le résultat pour un dé équilibré ; ici les faces paires, plus grandes, sont plus probables.
- [ ] $\frac{12}{20}=\frac35$
  > Faux : la constante de proportionnalité se détermine par $\sum_kP(\{k\})=1$, donc on divise par $21$, pas par $20$.
- [ ] $\frac{2}{21}+\frac{4}{21}$
  > Faux : la face $6$ a été oubliée.
