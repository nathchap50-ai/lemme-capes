---
notions: [graphes-et-matrices]
origine: lemme
relecture: a-relire
---

## Matrice d'adjacence d'un graphe à $n$ sommets {#adjacence}
$M=(m_{ij})$, où $m_{ij}$ est le nombre d'arêtes (ou d'arcs) de $i$ vers $j$. Pour un graphe non orienté, $M$ est symétrique.

## Que compte $(M^k)_{ij}$ ? {#theoreme}
Le nombre de chemins (ou chaînes) de longueur $k$ allant de $i$ à $j$, sommets répétés autorisés.

## Diagonale de $M^2$ pour un graphe simple non orienté {#degre}
$(M^2)_{ii}$ est le degré du sommet $i$ : chaque voisin donne un aller-retour.

## Idée de la preuve du théorème {#preuve}
$(M^{k+1})_{ij}=\sum_l(M^k)_{il}m_{lj}$ : un chemin de longueur $k+1$ de $i$ à $j$ est un chemin de longueur $k$ de $i$ à un sommet $l$, suivi d'un arc de $l$ à $j$.

## Graphe probabiliste {#transition}
La matrice de transition $P$ a des lignes de somme $1$ ; la loi (vecteur ligne) vérifie $\pi_{m+1}=\pi_mP$, donc $\pi_m=\pi_0P^m$. Un état stable vérifie $\pi=\pi P$.
