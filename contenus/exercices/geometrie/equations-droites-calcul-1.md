---
id: equations-droites-calcul-1
type: calcul
titre: "Distance d'un point à une droite"
notions: [equations-droites]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé, calcule la distance du point $A(1,2)$ à la droite $\mathcal{D}$ d'équation $3x-4y+15=0$.

## Indices
1. La formule fait intervenir $|ax_0+by_0+c|$ et $\sqrt{a^2+b^2}$.
2. Pourquoi faut-il un repère orthonormé ?

## Étape clé
$d(A,\mathcal{D})=\frac{|3\times 1-4\times 2+15|}{\sqrt{3^2+4^2}}$.

## Corrigé
Le repère est orthonormé, donc
$$
d(A,\mathcal{D})=\frac{|3-8+15|}{\sqrt{9+16}}=\frac{10}{5}=2.
$$
Interprétation : le projeté orthogonal $H$ de $A$ sur $\mathcal{D}$ vérifie $AH=2$, et le cercle de centre $A$ et de rayon $2$ est tangent à $\mathcal{D}$.

## Erreurs fréquentes
- Oublier la valeur absolue et obtenir un nombre qui pourrait être négatif.
- Diviser par $a^2+b^2=25$ au lieu de $\sqrt{a^2+b^2}=5$.
