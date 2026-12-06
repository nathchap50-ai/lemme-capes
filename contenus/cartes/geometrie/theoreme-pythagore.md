---
notions: [theoreme-pythagore]
origine: lemme
relecture: a-relire
---

## Énoncé du théorème de Pythagore et de sa réciproque {#enonce}
Un triangle $ABC$ est rectangle en $A$ si et seulement si $BC^2=AB^2+AC^2$. Le sens direct calcule une longueur, la réciproque prouve un angle droit.

## Comment prouver qu'un triangle n'est pas rectangle ? {#contraposee}
On compare le carré du **plus grand** côté à la somme des carrés des deux autres ; s'ils diffèrent, la contraposée du théorème direct conclut.

## Que dit le signe de $AB^2+AC^2-BC^2$ ? {#signe}
Il est du signe de $\cos\widehat{A}$ : positif si $\widehat A$ est aigu, nul s'il est droit, négatif s'il est obtus (formule d'Al-Kashi).

## Généralisation : formule d'Al-Kashi {#al-kashi}
$BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat{A}$ ; le théorème de Pythagore en est le cas $\widehat A=90°$.

## Preuve vectorielle en une ligne {#preuve}
$BC^2=\|\overrightarrow{AC}-\overrightarrow{AB}\|^2=AB^2+AC^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AC}$, et $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ si et seulement si $(AB)\perp(AC)$.
