---
id: groupes-isometries-figures-calcul-1
type: calcul
titre: "Les rotations du tétraèdre régulier"
notions: [groupes-isometries-figures]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '12'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $T$ un tétraèdre régulier. Calcule l'ordre du groupe $\mathrm{Is}^+(T)$ des déplacements de l'espace qui conservent $T$, à l'aide de la relation entre orbite et stabilisateur.

## Indices
1. $\mathrm{Is}^+(T)$ agit sur les $4$ sommets : l'action est-elle transitive ?
2. Quels déplacements conservent $T$ et fixent un sommet $A$ ?

## Étape clé
Le stabilisateur d'un sommet est formé des $3$ rotations d'axe la hauteur issue de ce sommet, d'angles $0$, $\frac{2\pi}3$, $\frac{4\pi}3$.

## Corrigé
**Orbite.** Pour deux sommets $A$ et $B$, le demi-tour d'axe la droite joignant les milieux de $[AB]$ et de l'arête opposée $[CD]$ échange $A$ et $B$ (et $C$ et $D$) et conserve $T$. L'action sur les $4$ sommets est donc transitive : l'orbite de $A$ a $4$ éléments.

**Stabilisateur.** Un déplacement qui conserve $T$ et fixe $A$ conserve la face opposée $BCD$, donc fixe son centre $G_A$, et fixe la droite $(AG_A)$ point par point. C'est une rotation d'axe $(AG_A)$ qui permute $B$, $C$, $D$ : d'angle $0$, $\frac{2\pi}3$ ou $\frac{4\pi}3$. Ces trois rotations conviennent.

**Ordre.** $|\mathrm{Is}^+(T)|=|\text{orbite}|\times|\text{stabilisateur}|=4\times 3=12$.

On montre ensuite que $\mathrm{Is}^+(T)\simeq\mathfrak{A}_4$ : les permutations des sommets réalisées par des déplacements sont exactement les permutations paires.

## Erreurs fréquentes
- Compter les réflexions, qui sont des antidéplacements : $\mathrm{Is}(T)$ est d'ordre $24$.
- Oublier l'identité dans le stabilisateur.
