---
id: vecteurs-plan-demo-1
type: demonstration
titre: "Parallélogramme et milieux des diagonales"
notions: [vecteurs-plan]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: [parallelogramme-ordre-sommets, chasles-sans-enchainement]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$, $B$, $C$, $D$ quatre points du plan. Démontre que $\overrightarrow{AB}=\overrightarrow{DC}$ si et seulement si les segments $[AC]$ et $[BD]$ ont le même milieu.

## Indices
1. Fixe un point $O$ et exprime tous les vecteurs à partir de $O$ avec la relation de Chasles.
2. Le milieu $I$ de $[AC]$ vérifie $\overrightarrow{OA}+\overrightarrow{OC}=2\overrightarrow{OI}$.

## Étape clé
$\overrightarrow{AB}=\overrightarrow{DC}\iff\overrightarrow{OA}+\overrightarrow{OC}=\overrightarrow{OB}+\overrightarrow{OD}$.

## Corrigé
Soit $O$ un point quelconque, $I$ le milieu de $[AC]$ et $J$ celui de $[BD]$. Par la relation de Chasles,
$$
\overrightarrow{AB}=\overrightarrow{DC}\iff\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{OC}-\overrightarrow{OD}\iff\overrightarrow{OB}+\overrightarrow{OD}=\overrightarrow{OA}+\overrightarrow{OC}.
$$
Or $\overrightarrow{OA}+\overrightarrow{OC}=2\overrightarrow{OI}$ et $\overrightarrow{OB}+\overrightarrow{OD}=2\overrightarrow{OJ}$. La condition équivaut donc à $\overrightarrow{OI}=\overrightarrow{OJ}$, c'est-à-dire à $I=J$.

Lorsque les points ne sont pas alignés, on retrouve la caractérisation du parallélogramme $ABCD$ par ses diagonales.

## Erreurs fréquentes
- Écrire $\overrightarrow{AB}=\overrightarrow{CD}$ au lieu de $\overrightarrow{DC}$ pour le parallélogramme $ABCD$.
- Ne démontrer qu'un des deux sens ; ici la chaîne d'équivalences les donne tous les deux.
