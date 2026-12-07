---
notions: [homotheties-projections-symetries]
origine: lemme
relecture: a-relire
---

## Projection sur $F$ parallèlement à $G$ {#projection}
Si $E=F\oplus G$ et $x=x_F+x_G$ ($x_F\in F$, $x_G\in G$), la projection sur $F$ parallèlement à $G$ est $p:x\mapsto x_F$. Son image est $F$, son noyau $G$.

## Caractérisation des projections {#caracterisation}
Un endomorphisme $p$ est une projection si et seulement si $p\circ p=p$. Alors $E=\operatorname{Im} p\oplus\operatorname{Ker} p$ et $\operatorname{Im} p=\operatorname{Ker}(p-\mathrm{id}_E)$.

## Caractérisation des symétries {#symetrie}
$s$ est une symétrie si et seulement si $s\circ s=\mathrm{id}_E$ ; c'est la symétrie par rapport à $\operatorname{Ker}(s-\mathrm{id}_E)$ parallèlement à $\operatorname{Ker}(s+\mathrm{id}_E)$, et $s=2p-\mathrm{id}_E$.

## Images d'une base adaptée à $E=F\oplus G$ {#matrices}
Si $(e_1,\dots,e_k)$ est une base de $F$ et $(e_{k+1},\dots,e_n)$ une base de $G$ : la projection sur $F$ envoie $e_i$ sur $e_i$ pour $i\leq k$ et sur $0$ sinon ; la symétrie par rapport à $F$ envoie $e_i$ sur $e_i$ pour $i\leq k$ et sur $-e_i$ sinon.

## Que vaut $\mathrm{id}_E-p$ si $p$ est une projection ? {#complementaire}
La projection sur $\operatorname{Ker} p$ parallèlement à $\operatorname{Im} p$.

## Une projection est-elle forcément orthogonale ? {#orthogonale}
Non. La notion ne demande aucun produit scalaire : seul le choix du supplémentaire $G$ compte.
