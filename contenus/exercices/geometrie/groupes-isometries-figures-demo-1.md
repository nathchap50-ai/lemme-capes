---
id: groupes-isometries-figures-demo-1
type: demonstration
titre: "Les isométries d'une figure finie fixent son isobarycentre"
notions: [groupes-isometries-figures]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\mathcal{F}=\{A_1,\dots,A_n\}$ un ensemble fini de points du plan, d'isobarycentre $G$, et $f$ une isométrie telle que $f(\mathcal{F})=\mathcal{F}$.

1. Démontre que $f(G)=G$.
2. En déduire que les rotations de $\mathrm{Is}(\mathcal{F})$ ont toutes le même centre et que $\mathrm{Is}(\mathcal{F})$ ne contient aucune translation de vecteur non nul.

## Indices
1. Une isométrie est affine, donc conserve les barycentres.
2. $f$ induit une permutation des $A_i$.

## Étape clé
$f(G)$ est l'isobarycentre des $f(A_i)$, qui sont les $A_i$ dans un autre ordre.

## Corrigé
1. Une isométrie est une application affine, donc elle conserve les barycentres : $f(G)$ est l'isobarycentre de $f(A_1),\dots,f(A_n)$. Comme $f$ est injective et $f(\mathcal{F})=\mathcal{F}$, la famille $\big(f(A_1),\dots,f(A_n)\big)$ est une permutation de $(A_1,\dots,A_n)$. L'isobarycentre ne dépend pas de l'ordre des points : $f(G)=G$.

2. Une rotation d'angle non nul n'a qu'un point fixe, son centre : toute rotation non triviale de $\mathrm{Is}(\mathcal{F})$ a donc pour centre $G$. Une translation de vecteur non nul n'a aucun point fixe : elle ne peut pas appartenir à $\mathrm{Is}(\mathcal{F})$.

## Erreurs fréquentes
- Oublier que l'isobarycentre est invariant par permutation des points, ce qui est l'argument clé.
- Affirmer que $f$ fixe chaque point $A_i$ : elle les permute seulement.
