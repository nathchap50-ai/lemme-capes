---
id: arbres-ponderes-qcm-2
notions: [arbres-ponderes]
geste: rappeler
difficulte: 1
duree: 1
confusions: [conditionnelle-et-intersection]
origine: lemme
relecture: a-relire
---

## Question
Dans un arbre pondéré dont le premier niveau porte $A$ et $\overline{A}$, que porte la branche qui va du nœud $A$ au nœud $B$ ?

## Choix
- [x] $P_A(B)$
  > Juste : une branche issue d'un nœud porte la probabilité de l'événement d'arrivée, conditionnée par les événements du chemin qui y mène.
- [ ] $P(A\cap B)$
  > Faux : c'est la probabilité du **chemin** $A\to B$, obtenue par produit des branches : $P(A)P_A(B)$.
- [ ] $P(B)$
  > Faux : $P(B)$ s'obtient en additionnant les probabilités de tous les chemins qui mènent à $B$.
- [ ] $P_B(A)$
  > Faux : le conditionnement va dans le sens de l'arbre ; $P_B(A)$ demande la formule de Bayes.
