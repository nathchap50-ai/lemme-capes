---
id: angle-inscrit-angle-au-centre-demo-1
type: demonstration
titre: "Le théorème de l'angle inscrit, cas où le centre est intérieur"
notions: [angle-inscrit-angle-au-centre]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
$A$, $B$, $M$ sont trois points distincts d'un cercle de centre $O$.

1. On suppose que $[MB]$ est un diamètre. Démontre que $\widehat{AOB}=2\widehat{AMB}$.
2. On suppose que $O$ est intérieur à l'angle $\widehat{AMB}$. En introduisant le point $M'$ diamétralement opposé à $M$, démontre que $\widehat{AOB}=2\widehat{AMB}$.

## Indices
1. Le triangle $OAM$ est isocèle en $O$ ; utilise l'angle extérieur en $O$.
2. Découpe $\widehat{AMB}$ en $\widehat{AMM'}+\widehat{M'MB}$.

## Étape clé
Un angle extérieur d'un triangle est égal à la somme des deux angles intérieurs non adjacents.

## Corrigé
1. $O$ est le milieu de $[MB]$. Le triangle $OAM$ est isocèle en $O$ ($OA=OM$), donc $\widehat{OAM}=\widehat{OMA}=\widehat{AMB}$. L'angle $\widehat{AOB}$ est l'angle extérieur en $O$ du triangle $OAM$ (car $M$, $O$, $B$ sont alignés dans cet ordre), donc
$$
\widehat{AOB}=\widehat{OAM}+\widehat{OMA}=2\widehat{AMB}.
$$

2. Soit $M'$ le point diamétralement opposé à $M$. Comme $O$ est intérieur à l'angle $\widehat{AMB}$, la demi-droite $[MM')$ partage cet angle : $\widehat{AMB}=\widehat{AMM'}+\widehat{M'MB}$, et de même $\widehat{AOB}=\widehat{AOM'}+\widehat{M'OB}$. D'après 1, appliqué aux diamètres $[MM']$ avec les points $A$ puis $B$ :
$$
\widehat{AOM'}=2\widehat{AMM'},\qquad\widehat{M'OB}=2\widehat{M'MB}.
$$
En additionnant, $\widehat{AOB}=2\widehat{AMB}$.

Le cas où $O$ est extérieur à l'angle se traite de même avec une différence d'angles.

## Erreurs fréquentes
- Utiliser que $OAM$ est isocèle sans dire pourquoi ($OA$ et $OM$ sont des rayons).
- Additionner les angles sans justifier que $[MM')$ est à l'intérieur de l'angle $\widehat{AMB}$.
