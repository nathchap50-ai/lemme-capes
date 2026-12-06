---
id: produit-scalaire-plan-demo-1
type: demonstration
titre: "Le cercle de diamètre [AB] par le produit scalaire"
notions: [produit-scalaire-plan]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A\neq B$ deux points du plan et $I$ le milieu de $[AB]$.

1. Démontre que, pour tout point $M$, $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$.
2. En déduire que l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$.

## Indices
1. Écris $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}$.
2. Utilise $\overrightarrow{IB}=-\overrightarrow{IA}$.

## Étape clé
$\overrightarrow{MA}\cdot\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})\cdot(\overrightarrow{MI}-\overrightarrow{IA})=MI^2-IA^2$.

## Corrigé
1. Par la relation de Chasles et puisque $\overrightarrow{IB}=-\overrightarrow{IA}$ :
$$
\overrightarrow{MA}\cdot\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})\cdot(\overrightarrow{MI}-\overrightarrow{IA})=MI^2-IA^2=MI^2-\frac{AB^2}{4},
$$
par bilinéarité et symétrie du produit scalaire (les termes croisés se compensent).

2. Donc $\overrightarrow{MA}\cdot\overrightarrow{MB}=0\iff MI^2=\frac{AB^2}{4}\iff MI=\frac{AB}{2}$, les longueurs étant positives. C'est exactement le cercle de centre $I$ et de rayon $\frac{AB}2$, c'est-à-dire le cercle de diamètre $[AB]$.

On retrouve que, pour $M$ distinct de $A$ et $B$, l'angle $\widehat{AMB}$ est droit si et seulement si $M$ est sur ce cercle.

## Erreurs fréquentes
- Oublier les points $A$ et $B$ eux-mêmes, qui vérifient l'égalité (vecteur nul) et sont sur le cercle.
- Passer de $MI^2=\frac{AB^2}4$ à $MI=\pm\frac{AB}2$.
