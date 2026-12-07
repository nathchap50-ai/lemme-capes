---
id: constructions-geometriques-calcul-1
type: calcul
titre: "Longueur d'une tangente et puissance d'un point"
notions: [constructions-geometriques]
utilise: [produit-scalaire-plan]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'PT=12\text{ ; }PM\times PN=144'
origine: lemme
relecture: a-relire
---

## Énoncé
Un cercle a pour centre $O$ et pour rayon $5$. Un point $P$ est tel que $OP=13$. On trace une tangente au cercle issue de $P$, qui le touche en $T$. Calcule $PT$.

Une droite passant par $P$ coupe maintenant le cercle en deux points $M$ et $N$. Démontre que $\overrightarrow{PM}\cdot\overrightarrow{PN}=OP^2-r^2$ (puissance du point $P$ par rapport au cercle), et déduis-en $PM\times PN$.

## Indices
1. Quel angle forment la tangente et le rayon $[OT]$ ?
2. Applique le théorème de Pythagore dans le bon triangle.
3. Pour la puissance du point, introduis le milieu $I$ de $[MN]$, projeté orthogonal de $O$ sur $(MN)$.

## Étape clé
Le triangle $OTP$ est rectangle en $T$.

## Corrigé
Une tangente à un cercle est perpendiculaire au rayon au point de contact : $(PT)\perp(OT)$, donc le triangle $OTP$ est rectangle en $T$. D'après le théorème de Pythagore,
$$
PT^2=OP^2-OT^2=169-25=144,\qquad PT=12.
$$
Les deux tangentes issues de $P$ ont la même longueur, ce qui se voit par symétrie par rapport à $(OP)$.

**Puissance du point.** Soit $I$ le milieu de $[MN]$ ; comme $OM=ON$, $O$ est sur la médiatrice de $[MN]$, donc $(OI)\perp(MN)$. Avec $\overrightarrow{IN}=-\overrightarrow{IM}$,
$$
\overrightarrow{PM}\cdot\overrightarrow{PN}=(\overrightarrow{PI}+\overrightarrow{IM})\cdot(\overrightarrow{PI}-\overrightarrow{IM})=PI^2-IM^2 .
$$
Par Pythagore dans les triangles rectangles en $I$ : $PI^2=OP^2-OI^2$ et $IM^2=OM^2-OI^2=r^2-OI^2$. Donc $\overrightarrow{PM}\cdot\overrightarrow{PN}=OP^2-r^2$, quantité qui ne dépend pas de la droite. Ici $P$ est extérieur au cercle, $M$ et $N$ sont du même côté de $P$ sur la droite, les vecteurs sont de même sens et $PM\times PN=169-25=144=PT^2$. La tangente apparaît comme le cas limite $M=N=T$.

## Erreurs fréquentes
- Écrire $PT^2=OP^2+OT^2$, en prenant $[PT]$ pour l'hypoténuse.
- Supposer l'angle droit en $O$.
