---
notions: [combinaisons]
origine: lemme
relecture: a-relire
---

## Définition et formule de $\binom{n}{k}$ {#definition}
$\binom{n}{k}$ est le nombre de parties à $k$ éléments d'un ensemble à $n$ éléments. Pour $0\leq k\leq n$, $\binom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$ ; il vaut $0$ si $k>n$.

## Relation de Pascal et son domaine de validité {#pascal}
Pour $n\geq 1$ et $1\leq k\leq n-1$ : $\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}$. Preuve combinatoire : on sépare les parties qui contiennent un élément fixé de celles qui ne le contiennent pas.

## Symétrie des coefficients binomiaux {#symetrie}
$\binom{n}{k}=\binom{n}{n-k}$ : l'application $A\mapsto E\setminus A$ est une bijection entre parties à $k$ éléments et parties à $n-k$ éléments.

## Formule du « capitaine » {#capitaine}
Pour $1\leq k\leq n$, $k\binom{n}{k}=n\binom{n-1}{k-1}$ : choisir une équipe de $k$ puis son capitaine, ou le capitaine puis les $k-1$ autres.

## Nombre de chemins de $(0,0)$ à $(p,q)$ par pas unitaires vers la droite ou vers le haut {#chemins}
$\binom{p+q}{p}$ : un chemin compte $p+q$ pas, et il est déterminé par la position de ses $p$ pas horizontaux.

## Compter les parties à $k$ éléments qui contiennent au moins un élément de $B$ {#au-moins-un}
Par le complémentaire : $\binom{n}{k}-\binom{n-b}{k}$ où $b=\operatorname{card}(B)$. Le produit $b\binom{n-1}{k-1}$ compte plusieurs fois les parties qui contiennent plusieurs éléments de $B$.
