---
id: applications-affines-demo-1
type: demonstration
titre: "Une involution affine a des points fixes"
notions: [applications-affines]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $s$ une application affine d'un espace affine réel $\mathcal{E}$ dans lui-même telle que $s\circ s=\mathrm{id}_{\mathcal{E}}$. Démontre que, pour tout point $M$, le milieu $I$ de $[M\,s(M)]$ est un point fixe de $s$. En déduire que $s$ admet au moins un point fixe.

## Indices
1. Une application affine conserve les milieux.
2. Calcule $s(I)$.

## Étape clé
$s(I)$ est le milieu de $[s(M)\,s(s(M))]=[s(M)\,M]$.

## Corrigé
Soit $M\in\mathcal{E}$ et $I$ le milieu de $[M\,s(M)]$, c'est-à-dire l'isobarycentre de $M$ et $s(M)$. Une application affine conserve les barycentres, donc $s(I)$ est l'isobarycentre de $s(M)$ et $s(s(M))=M$, c'est-à-dire le milieu de $[s(M)\,M]$ : $s(I)=I$.

L'espace $\mathcal{E}$ est non vide ; en prenant un point $M$ quelconque, on obtient un point fixe $I$. Ainsi $s$ est une symétrie par rapport à l'ensemble (non vide) de ses points fixes, parallèlement à une direction convenable.

## Erreurs fréquentes
- Supposer que $s$ est linéaire, et donc fixe l'origine : c'est justement ce qu'il faut éviter.
- Oublier de dire que l'existence d'un point $M$ suffit à conclure.
