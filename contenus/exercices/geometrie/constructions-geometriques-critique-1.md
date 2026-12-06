---
id: constructions-geometriques-critique-1
type: critique
titre: "Construire une moyenne géométrique"
notions: [constructions-geometriques]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [relations-triangle-rectangle-melangees]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On place sur une droite des points $A$, $H$, $B$ dans cet ordre, avec $AH=a$ et $HB=b$. On trace le demi-cercle de diamètre $[AB]$ et la perpendiculaire à $(AB)$ en $H$, qui le coupe en $M$. Un élève calcule $HM$. Trouve la ligne fautive, puis calcule correctement $HM$.

## Raisonnement
1. $M$ est sur le cercle de diamètre $[AB]$ et distinct de $A$ et $B$, donc le triangle $AMB$ est rectangle en $M$.
2. $H$ est le pied de la hauteur issue de $M$ dans le triangle $AMB$.
3. Dans le triangle rectangle $AMB$ de hauteur $[MH]$, on a $HM^2=AH\times AB$.
4. Donc $HM=\sqrt{a(a+b)}$.

## Indices
1. Compare les triangles $AHM$ et $MHB$ : quels sont leurs angles ?
2. Quelle relation fait intervenir $AH\times AB$ ?

## Étape clé
Les triangles $AHM$ et $MHB$ sont semblables, d'où $\frac{HM}{HA}=\frac{HB}{HM}$.

## Corrigé
Les lignes 1 et 2 sont justes. **La ligne 3 est fausse** : $AH\times AB$ est égal à $AM^2$, pas à $HM^2$.

Relation correcte : les triangles $AHM$ et $MHB$ sont rectangles en $H$, et $\widehat{HAM}=\widehat{HMB}$, puisque tous deux sont complémentaires de $\widehat{AMH}$ (dans $AHM$ d'une part, dans l'angle droit $\widehat{AMB}$ d'autre part). Ils sont donc semblables, et
$$
\frac{HM}{HA}=\frac{HB}{HM},\qquad HM^2=HA\times HB=ab,\qquad HM=\sqrt{ab}.
$$
La construction fournit la moyenne géométrique de $a$ et $b$ ; avec $b=1$, elle construit $\sqrt a$.

## Erreurs fréquentes
- Accuser la ligne 1 : un triangle inscrit dans un demi-cercle, de côté le diamètre, est bien rectangle.
- Vérifier la formule sur un cas où $a=b$ seulement, qui ne départage pas les relations.
