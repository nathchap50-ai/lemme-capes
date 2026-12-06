---
id: determinant-endomorphisme-qcm-2
notions: [determinant-endomorphisme]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est le déterminant de l'endomorphisme $\varphi:M\mapsto M^{\top}$ de $\mathcal{M}_2(\mathbb{R})$ ?

## Choix
- [x] $-1$
  > Juste : dans la base $(E_{11},E_{12},E_{21},E_{22})$, $\varphi$ fixe $E_{11}$ et $E_{22}$ et échange $E_{12}$ et $E_{21}$ ; sa matrice est une matrice de transposition de deux vecteurs de base, de déterminant $-1$.
- [ ] $1$
  > Faux : on a pris le déterminant d'une matrice transposée, $\det(M^{\top})=\det M$, pour le déterminant de l'application $\varphi$.
- [ ] $0$
  > Faux : $\varphi\circ\varphi=\mathrm{id}$, donc $\varphi$ est bijective.
- [ ] Ça dépend de $M$.
  > Faux : $\det\varphi$ est un nombre attaché à l'endomorphisme $\varphi$, pas à une matrice $M$ particulière.
