---
id: constructions-geometriques-demo-1
type: demonstration
titre: "Justifier la construction de la médiatrice au compas"
notions: [constructions-geometriques]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: [construction-sans-justification]
origine: lemme
relecture: a-relire
---

## Énoncé
On trace deux arcs de cercle de même rayon $r$, l'un centré en $A$, l'autre en $B$. Ils se coupent en deux points $P$ et $Q$.

1. Pourquoi faut-il $r>\frac{AB}{2}$ ?
2. Démontre que la droite $(PQ)$ est la médiatrice de $[AB]$. Tu pourras utiliser la caractérisation de la médiatrice par l'équidistance.

## Indices
1. Si $r<\frac{AB}2$, les deux cercles peuvent-ils se couper ?
2. Que vaut $PA$ ? Et $PB$ ?

## Étape clé
$PA=PB=r$ et $QA=QB=r$ : $P$ et $Q$ sont deux points distincts de la médiatrice.

## Corrigé
1. Si un point $M$ était sur les deux cercles, l'inégalité triangulaire donnerait $AB\leq MA+MB=2r$. Pour $r<\frac{AB}{2}$, les cercles ne se coupent donc pas ; pour $r=\frac{AB}{2}$, ils sont tangents au milieu de $[AB]$, et l'on n'obtient qu'un point. Avec $r>\frac{AB}{2}$, ils se coupent en deux points distincts, symétriques par rapport à $(AB)$.

2. $P$ est sur les deux cercles, donc $PA=r=PB$ : $P$ est équidistant de $A$ et $B$, donc sur la médiatrice de $[AB]$. De même pour $Q$. Les points $P$ et $Q$ sont distincts, donc la droite $(PQ)$, qui passe par deux points de la médiatrice, est la médiatrice elle-même.

## Erreurs fréquentes
- Affirmer que $(PQ)$ « est perpendiculaire à $(AB)$ » sans le démontrer.
- Oublier de dire que $P\neq Q$, nécessaire pour définir la droite.
