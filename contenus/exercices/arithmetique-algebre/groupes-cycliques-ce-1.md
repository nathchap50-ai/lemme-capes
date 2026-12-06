---
id: groupes-cycliques-ce-1
type: contre-exemple
titre: "Abélien sans être cyclique"
notions: [groupes-cycliques]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [abelien-donc-cyclique, monogene-cyclique]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne en justifiant :
1. un groupe abélien fini qui n'est pas cyclique ;
2. un groupe monogène qui n'est pas cyclique ;
3. un groupe fini non abélien (il n'est donc pas cyclique).

## Indices
1. Un groupe de cardinal $4$ dont tous les éléments non neutres sont d'ordre $2$.
2. Relis la définition de « cyclique ».
3. Pense au plus petit groupe symétrique non commutatif.

## Étape clé
Un groupe cyclique de cardinal $n$ a un élément d'ordre $n$ ; il suffit de montrer qu'il n'y en a pas.

## Corrigé
1. $(\mathbb{Z}/2\mathbb{Z})^2$ : abélien, de cardinal $4$, et $2(x, y) = (0, 0)$ pour tout élément : aucun n'est d'ordre $4$.
2. $(\mathbb{Z}, +)$ est engendré par $1$, mais il est infini ; « cyclique » exige un groupe fini.
3. $S_3$ : $(1\ 2)(2\ 3) = (1\ 2\ 3)$ et $(2\ 3)(1\ 2) = (1\ 3\ 2)$. Un groupe monogène est abélien (les puissances d'un même élément commutent), donc $S_3$ n'est pas cyclique.
