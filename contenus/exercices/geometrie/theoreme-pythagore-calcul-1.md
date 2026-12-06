---
id: theoreme-pythagore-calcul-1
type: calcul
titre: "Diagonale d'un pavé droit"
notions: [theoreme-pythagore]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '13'
origine: lemme
relecture: a-relire
---

## Énoncé
Un pavé droit $ABCDEFGH$ a pour dimensions $AB=3$, $AD=4$ et $AE=12$ (la face $ABCD$ est opposée à $EFGH$, $E$ au-dessus de $A$, $G$ au-dessus de $C$). Calcule la longueur de la diagonale $[AG]$.

## Indices
1. Le triangle $ACG$ est rectangle : en quel sommet ?
2. Calcule d'abord $AC$ dans la face $ABCD$.

## Étape clé
Appliquer deux fois le théorème de Pythagore : dans $ABC$ rectangle en $B$, puis dans $ACG$ rectangle en $C$.

## Corrigé
Dans le rectangle $ABCD$, le triangle $ABC$ est rectangle en $B$, donc $AC^2=AB^2+BC^2=9+16=25$.

L'arête $[CG]$ est perpendiculaire à la face $ABCD$, donc à la droite $(AC)$ qu'elle contient : le triangle $ACG$ est rectangle en $C$, et
$$
AG^2=AC^2+CG^2=25+144=169,\qquad AG=13.
$$
Plus généralement, la diagonale d'un pavé de dimensions $a,b,c$ vaut $\sqrt{a^2+b^2+c^2}$.

## Erreurs fréquentes
- Affirmer que $ACG$ est rectangle sans le justifier par l'orthogonalité de l'arête $[CG]$ et de la face $ABCD$.
- Additionner les longueurs au lieu de leurs carrés.
