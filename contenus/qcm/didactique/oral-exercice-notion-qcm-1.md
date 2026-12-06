---
id: oral-exercice-notion-qcm-1
notions: [oral-exercice-notion]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $E$ un ensemble à $n$ éléments. Combien y a-t-il de couples $(A, B)$ de parties de $E$ avec $A \subset B$ ?

## Choix
- [x] $3^n$
  > Juste : chaque élément est soit dans $A$, soit dans $B \setminus A$, soit hors de $B$, et ces choix sont indépendants.
- [ ] $4^n$
  > Faux : c'est le nombre de couples $(A, B)$ quelconques ; la configuration « dans $A$ mais pas dans $B$ » est exclue.
- [ ] $2^n$
  > Faux : c'est le nombre de parties de $E$.
- [ ] $\binom{2n}{n}$
  > Faux : pour $n = 1$, on trouve $3$ couples ($(\emptyset, \emptyset)$, $(\emptyset, E)$, $(E, E)$) et non $2$.
