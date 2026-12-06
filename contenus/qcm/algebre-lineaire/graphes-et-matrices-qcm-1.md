---
id: graphes-et-matrices-qcm-1
notions: [graphes-et-matrices]
geste: appliquer
difficulte: 1
duree: 2
confusions: [chemins-sans-repetition]
origine: lemme
relecture: a-relire
---

## Question
Dans le graphe triangle (trois sommets reliés deux à deux, sans boucle), combien y a-t-il de chaînes de longueur $2$ du sommet $1$ au sommet $1$, et du sommet $1$ au sommet $2$ ?

## Choix
- [x] $2$ et $1$
  > Juste : $1\to 2\to 1$ et $1\to 3\to 1$ ; puis $1\to 3\to 2$ seulement. On a $M^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.
- [ ] $0$ et $1$
  > Faux : les allers-retours comptent ; la diagonale de $M^2$ donne les degrés.
- [ ] $2$ et $2$
  > Faux : $1\to 2\to 2$ exigerait une boucle en $2$.
- [ ] $1$ et $1$
  > Faux : il y a deux voisins de $1$, donc deux allers-retours.
