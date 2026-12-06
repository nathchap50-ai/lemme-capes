---
id: droites-remarquables-triangle-demo-1
type: demonstration
titre: "Concourance des médiatrices"
notions: [droites-remarquables-triangle]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $ABC$ un triangle (points non alignés). Démontre que les trois médiatrices de ses côtés sont concourantes, en un point $O$ centre d'un cercle passant par $A$, $B$ et $C$. Tu admettras que la médiatrice d'un segment $[PQ]$ est l'ensemble des points équidistants de $P$ et $Q$.

## Indices
1. Montre d'abord que les médiatrices de $[AB]$ et $[AC]$ se coupent.
2. Utilise ensuite la caractérisation par l'équidistance.

## Étape clé
$OA=OB$ et $OA=OC$ entraînent $OB=OC$.

## Corrigé
Les médiatrices $m_{AB}$ et $m_{AC}$ sont perpendiculaires respectivement à $(AB)$ et à $(AC)$. Si elles étaient parallèles, $(AB)$ et $(AC)$ le seraient aussi ; comme elles ont le point $A$ en commun, elles seraient confondues et $A,B,C$ seraient alignés, ce qui est exclu. Donc $m_{AB}$ et $m_{AC}$ se coupent en un point $O$.

$O\in m_{AB}$ donne $OA=OB$ et $O\in m_{AC}$ donne $OA=OC$. Par suite $OB=OC$, donc $O\in m_{BC}$. Les trois médiatrices passent par $O$, et le cercle de centre $O$ et de rayon $OA=OB=OC$ passe par $A$, $B$ et $C$.

Ce cercle est unique : tout centre d'un cercle passant par $A$, $B$ et $C$ est équidistant des trois points, donc sur $m_{AB}\cap m_{AC}=\{O\}$.

## Erreurs fréquentes
- Oublier de justifier que les deux premières médiatrices se coupent, ce qui utilise le non-alignement.
- Conclure par la figure que la troisième médiatrice « passe aussi par $O$ ».
