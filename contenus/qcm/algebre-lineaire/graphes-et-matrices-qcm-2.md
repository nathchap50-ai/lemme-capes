---
id: graphes-et-matrices-qcm-2
notions: [graphes-et-matrices]
geste: rappeler
difficulte: 2
duree: 2
confusions: [chemins-sans-repetition, adjacence-transition]
origine: lemme
relecture: a-relire
---

## Question
Soit $M$ la matrice d'adjacence d'un graphe orienté. Quelles affirmations sont vraies ?

## Choix
- [x] $(M^3)_{ij}$ est le nombre de chemins de longueur $3$ de $i$ à $j$.
  > Juste : c'est le théorème, démontré par récurrence sur la longueur.
- [ ] $(M^3)_{ij}$ ne compte que les chemins dont les sommets sont deux à deux distincts.
  > Faux : les sommets peuvent se répéter.
- [ ] $M$ est toujours symétrique.
  > Faux : seulement si le graphe est non orienté (ou si chaque arc a son arc retour).
- [ ] Les lignes de $M$ ont pour somme $1$.
  > Faux : c'est une propriété des matrices de transition des graphes probabilistes, pas des matrices d'adjacence.
