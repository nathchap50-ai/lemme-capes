---
id: graphes-et-matrices-demo-1
type: demonstration
titre: "Puissances de la matrice d'adjacence"
notions: [graphes-et-matrices]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [chemins-sans-repetition]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $G$ un graphe orienté à $n$ sommets, de matrice d'adjacence $M$. Démontre que pour tout $k\geq 1$ et tous $i,j$, $(M^k)_{ij}$ est le nombre de chemins de longueur $k$ de $i$ à $j$.

## Indices
1. Récurrence sur $k$. Pour $k=1$, c'est la définition.
2. Classe les chemins de longueur $k+1$ de $i$ à $j$ selon leur avant-dernier sommet $l$.

## Étape clé
Le nombre de chemins de longueur $k+1$ de $i$ à $j$ dont l'avant-dernier sommet est $l$ vaut (chemins de longueur $k$ de $i$ à $l$) $\times$ (arcs de $l$ à $j$).

## Corrigé
Notons $c_k(i,j)$ le nombre de chemins de longueur $k$ de $i$ à $j$. Montrons $c_k(i,j)=(M^k)_{ij}$ par récurrence sur $k\geq 1$.

**Initialisation.** Un chemin de longueur $1$ est un arc : $c_1(i,j)=m_{ij}$.

**Hérédité.** Supposons le résultat vrai au rang $k$. Un chemin de longueur $k+1$ de $i$ à $j$ se décompose de façon unique en un chemin de longueur $k$ de $i$ à un sommet $l$ (son avant-dernier sommet), suivi d'un arc de $l$ à $j$. Pour $l$ fixé, il y a $c_k(i,l)\,m_{lj}$ tels chemins. En sommant sur les $n$ valeurs possibles de $l$ (ensembles disjoints) :
$$
c_{k+1}(i,j)=\sum_{l=1}^{n}c_k(i,l)\,m_{lj}=\sum_{l=1}^{n}(M^k)_{il}\,m_{lj}=(M^{k+1})_{ij}.
$$

## Erreurs fréquentes
- Oublier de justifier que la décomposition est unique et que les cas sont disjoints, ce qui permet d'additionner.
