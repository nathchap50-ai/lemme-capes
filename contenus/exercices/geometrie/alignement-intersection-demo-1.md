---
id: alignement-intersection-demo-1
type: demonstration
titre: "Un alignement dans un parallélogramme"
notions: [alignement-intersection]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [alignement-constate-sur-figure]
origine: lemme
relecture: a-relire
---

## Énoncé
$ABCD$ est un parallélogramme, $I$ est le milieu de $[BC]$ et $E$ le point défini par $\overrightarrow{DE}=\frac23\overrightarrow{DB}$. Démontre que $A$, $E$, $I$ sont alignés.

## Indices
1. Travaille dans le repère $(A;\overrightarrow{AB},\overrightarrow{AD})$.
2. Calcule les coordonnées de $E$ et de $I$, puis un déterminant.

## Étape clé
Dans ce repère, $E\left(\frac23,\frac13\right)$ et $I\left(1,\frac12\right)$.

## Corrigé
Comme $ABCD$ est un parallélogramme non aplati, $(A;\overrightarrow{AB},\overrightarrow{AD})$ est un repère, dans lequel $A(0,0)$, $B(1,0)$, $D(0,1)$ et $C(1,1)$ (car $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$).

- $\overrightarrow{DB}=(1,-1)$, donc $E=D+\frac23\overrightarrow{DB}=\left(\frac23,\frac13\right)$.
- $I$ est le milieu de $[BC]$ : $I\left(1,\frac12\right)$.

Alors $\det(\overrightarrow{AE},\overrightarrow{AI})=\frac23\times\frac12-1\times\frac13=0$ : les vecteurs sont colinéaires, et $A$, $E$, $I$ sont alignés.

Interprétation : $E$ est le centre de gravité du triangle $ABC$ (ses coordonnées sont la moyenne de celles de $A$, $B$, $C$), qui est sur la médiane $(AI)$.

## Erreurs fréquentes
- Utiliser un repère orthonormé qui n'existe pas ici : le repère $(A;\overrightarrow{AB},\overrightarrow{AD})$ suffit, car la colinéarité ne demande pas d'orthogonalité.
- Conclure à partir d'une figure.
