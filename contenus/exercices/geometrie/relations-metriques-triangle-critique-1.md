---
id: relations-metriques-triangle-critique-1
type: critique
titre: "Un triangle déclaré unique par la loi des sinus"
notions: [relations-metriques-triangle]
geste: verifier-hypotheses
difficulte: 3
duree: 12
profils: []
confusions: [sinus-donne-angle-unique]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche les triangles $ABC$ tels que $\widehat A=30°$, $b=CA=2$ et $a=BC=\sqrt2$. Trouve la ligne fautive, puis donne toutes les solutions pour l'angle $\widehat C$.

## Raisonnement
1. D'après la loi des sinus, $\frac{a}{\sin\widehat A}=\frac{b}{\sin\widehat B}$.
2. Donc $\sin\widehat B=\frac{b\sin\widehat A}{a}=\frac{2\times\frac12}{\sqrt2}=\frac{\sqrt2}{2}$.
3. Donc $\widehat B=45°$.
4. Par conséquent $\widehat C=180°-30°-45°=105°$, et le triangle est unique.

## Indices
1. Quels angles de $]0°,180°[$ ont pour sinus $\frac{\sqrt2}{2}$ ?
2. Chacun est-il compatible avec $\widehat A=30°$ ?

## Étape clé
$\sin\widehat B=\frac{\sqrt2}{2}$ équivaut à $\widehat B=45°$ ou $\widehat B=135°$, pour un angle de triangle.

## Corrigé
Les lignes 1 et 2 sont justes. **La ligne 3 est fausse** : sur $]0°,180°[$, $\sin\widehat B=\frac{\sqrt2}{2}$ a deux solutions, $45°$ et $135°$. Les deux conviennent, car $30°+135°=165°<180°$.

Il y a donc deux triangles : $\widehat B=45°$, $\widehat C=105°$, ou $\widehat B=135°$, $\widehat C=15°$. Dans le second, la loi des sinus donne $c=\frac{a\sin 15°}{\sin 30°}=2\sqrt2\sin 15°=\sqrt3-1\approx 0{,}73$ ; dans le premier, $c=2\sqrt2\sin 105°=\sqrt3+1$.

## Erreurs fréquentes
- Utiliser la touche $\sin^{-1}$ de la calculatrice, qui ne renvoie que l'angle aigu.
- Éliminer $135°$ sans vérifier la somme des angles.
