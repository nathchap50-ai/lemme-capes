---
id: calcul-determinants-qcm-2
notions: [calcul-determinants]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [operation-facteur-oublie]
origine: lemme
relecture: a-relire
---

## Question
On effectue sur une matrice carrée $A$ l'opération $L_2\leftarrow 3L_2-L_1$ et l'on obtient $A'$. Quelle relation est juste ?

## Choix
- [ ] $\det A'=\det A$
  > Faux : seule $L_2\leftarrow L_2+\beta L_1$ conserve le déterminant.
- [x] $\det A'=3\det A$
  > Juste : par linéarité par rapport à la ligne $2$, $\det A'=3\det A-\det(\text{matrice à deux lignes égales à }L_1)=3\det A$.
- [ ] $\det A'=-\det A$
  > Faux : le signe change lors d'un échange de lignes, pas ici.
- [ ] $\det A'=\frac13\det A$
  > Faux : c'est $\det A$ qui vaut $\frac13\det A'$.
