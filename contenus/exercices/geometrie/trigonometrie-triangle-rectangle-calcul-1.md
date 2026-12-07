---
id: trigonometrie-triangle-rectangle-calcul-1
type: calcul
titre: "Hauteur d'un arbre, valeur exacte de tan 15°"
notions: [trigonometrie-triangle-rectangle]
utilise: [angles-paralleles-triangle]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{20\sqrt{3}}{3}\ ;\ 2 - \sqrt{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Couchée au sol à $20$ m du pied d'un arbre vertical, sur un terrain horizontal, une personne voit le sommet de l'arbre sous un angle de $30°$ avec l'horizontale. Donne la valeur exacte de la hauteur de l'arbre, en mètres.
2. On note $O$ l'œil, $P$ le pied et $S$ le sommet de l'arbre. Sur la demi-droite $[PO)$, au-delà de $O$, on place le point $Q$ tel que $OQ = OS$. Calcule l'angle $\widehat{OQS}$, puis déduis-en la valeur exacte de $\tan 15°$, sans formule de trigonométrie.

## Indices
1. Fais un schéma : le triangle formé par l'œil, le pied et le sommet de l'arbre est rectangle.
2. Tu connais le côté adjacent à l'angle et tu cherches le côté opposé.
3. Le triangle $OQS$ est isocèle en $O$, et $\widehat{POS}$ est un angle extérieur de ce triangle.

## Étape clé
$\tan 30°=\frac{h}{20}$ avec $\tan 30°=\frac{\sqrt3}{3}$.

## Corrigé
**1.** Notons $O$ l'œil, $P$ le pied de l'arbre et $S$ son sommet. L'arbre est vertical et le sol horizontal, donc $OPS$ est rectangle en $P$, avec $OP=20$ et $\widehat{POS}=30°$. Alors
$$
\tan\widehat{POS}=\frac{PS}{OP},\qquad PS=20\tan 30°=20\times\frac{\sqrt3}{3}=\frac{20\sqrt3}{3}\approx 11{,}5\text{ m}.
$$

**2.** Le triangle $OQS$ est isocèle en $O$, donc $\widehat{OQS} = \widehat{OSQ}$. L'angle $\widehat{POS} = 30°$ est l'angle extérieur en $O$ de ce triangle : il vaut la somme des deux autres angles, d'où $\widehat{OQS} = 15°$. Par ailleurs $OS = \frac{PS}{\sin 30°} = 2\,PS = \frac{40\sqrt{3}}{3}$. Dans le triangle $PQS$ rectangle en $P$,
$$
\tan 15° = \frac{PS}{PQ} = \frac{PS}{PO + OS} = \frac{\frac{20\sqrt{3}}{3}}{20 + \frac{40\sqrt{3}}{3}} = \frac{\sqrt{3}}{3 + 2\sqrt{3}} = \frac{\sqrt{3}\,(2\sqrt{3} - 3)}{12 - 9} = 2 - \sqrt{3}.
$$
Contrôle : $2 - \sqrt{3} \approx 0{,}268$ et $\tan 15° \approx 0{,}268$.

## Erreurs fréquentes
- Utiliser le sinus ou le cosinus alors que l'hypoténuse n'est pas connue.
- Écrire $\tan 30°=\frac{20}{h}$ en inversant opposé et adjacent.
