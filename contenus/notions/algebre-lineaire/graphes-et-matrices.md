---
id: graphes-et-matrices
titre: "Graphes et matrice d'adjacence"
domaine: algebre-lineaire
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-matriciel]]"]
ouvre_sur: ["[[chaines-de-markov]]", "[[graphes-parcours]]"]
voir_aussi: ["[[puissances-matrices]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $G$ un graphe fini dont les sommets sont numérotés $1,\dots,n$. Sa **matrice d'adjacence** est $M=(m_{ij})\in\mathcal{M}_n(\mathbb{R})$, où $m_{ij}$ est le nombre d'arêtes (ou d'arcs, pour un graphe orienté) allant du sommet $i$ au sommet $j$. Pour un graphe simple, $m_{ij}\in\{0,1\}$. Pour un graphe non orienté, $M$ est symétrique.

Une **chaîne** (graphe non orienté) ou un **chemin** (graphe orienté) de longueur $k$ est une suite de $k$ arêtes (ou arcs) consécutives ; les sommets peuvent se répéter.

## Énoncé

**Théorème.** Pour tout $k\in\mathbb{N}^*$ et tous $i,j$, le coefficient $(M^k)_{ij}$ est le nombre de chemins (ou de chaînes) de longueur $k$ allant de $i$ à $j$.

Preuve par récurrence sur $k$ : $(M^{k+1})_{ij}=\sum_{l=1}^{n}(M^k)_{il}\,m_{lj}$, et un chemin de longueur $k+1$ de $i$ à $j$ est un chemin de longueur $k$ de $i$ à un sommet $l$, suivi d'un arc de $l$ à $j$.

Dans un graphe simple non orienté (sans boucle), la somme des coefficients de la ligne $i$ est le degré du sommet $i$ ; c'est aussi $(M^2)_{ii}=\sum_l m_{il}m_{li}=\sum_l m_{il}^2$ : chaque voisin de $i$ fournit un aller-retour.

**Graphe probabiliste.** Lorsque chaque arc porte une probabilité de transition et que les poids des arcs issus d'un sommet ont pour somme $1$, la matrice de transition $P$ a des lignes de somme $1$, et la loi $\pi_m$ (vecteur ligne) au rang $m$ vérifie $\pi_{m+1}=\pi_mP$, d'où $\pi_m=\pi_0P^m$ ([[chaines-de-markov]]).

## Exemples et contre-exemples

Graphe triangle (trois sommets reliés deux à deux) : $M=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ et $M^2=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$. Il y a $2$ chaînes de longueur $2$ de $1$ à $1$ ($1$-$2$-$1$ et $1$-$3$-$1$) et une seule de $1$ à $2$ ($1$-$3$-$2$).

## Erreurs classiques

- Croire que $(M^k)_{ij}$ compte les chemins sans répétition de sommets : les allers-retours sont comptés.
- Confondre matrice d'adjacence et matrice de transition d'un graphe probabiliste.
- Mélanger les conventions : ici le vecteur de probabilités est une **ligne**, multiplié à droite par $P$ ; avec la convention en colonnes, c'est $P^{\top}$ qui intervient.

## À l'oral

Au lycée, graphes et matrices sont au programme de l'option mathématiques expertes de terminale. Leçons bac+5 : 26 (modélisation par graphes, matrices), 40 (modèles d'évolution), 41 (problèmes et algorithmes, avec les [[graphes-parcours|parcours de graphes]]).
