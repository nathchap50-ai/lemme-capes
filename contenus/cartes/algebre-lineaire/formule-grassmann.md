---
notions: [formule-grassmann]
origine: lemme
relecture: a-relire
---

## Énonce la formule de Grassmann {#formule}
Si $F$ et $G$ sont deux sous-espaces de dimension finie d'un espace $E$, alors $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.

## Critère de somme directe par les dimensions {#directe}
$F+G$ est directe si et seulement si $\dim(F+G)=\dim F+\dim G$, c'est-à-dire $\dim(F\cap G)=0$.

## Deux plans vectoriels distincts de $\mathbb{R}^3$ {#deux-plans}
Leur somme est $\mathbb{R}^3$ (elle contient strictement un plan), donc $\dim(F\cap G)=2+2-3=1$ : ils se coupent selon une droite.

## Minoration de $\dim(F\cap G)$ dans un espace de dimension $n$ {#minoration}
$\dim(F\cap G)\geq\dim F+\dim G-n$, car $\dim(F+G)\leq n$.

## Existe-t-il une formule analogue pour trois sous-espaces ? {#trois}
Pas d'inclusion-exclusion : pour trois droites distinctes de $\mathbb{R}^2$, $\dim(F+G+H)=2$, alors que la formule « à la Poincaré » donnerait $3$.

## Idée de la preuve {#preuve}
On complète une base de $F\cap G$ en une base de $F$ et en une base de $G$ ; la réunion des trois morceaux est une base de $F+G$. Plus tard, autre voie : théorème du rang appliqué à $(x,y)\mapsto x+y$ sur $F\times G$.
