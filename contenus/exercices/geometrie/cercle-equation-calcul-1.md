---
id: cercle-equation-calcul-1
type: calcul
titre: "Tangente à un cercle centré à l'origine"
notions: [cercle-equation]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '3x+4y-25=0'
origine: lemme
relecture: a-relire
---

## Énoncé
En repère orthonormé, $\mathcal{C}$ est le cercle d'équation $x^2+y^2=25$. Vérifie que $T(3,4)$ appartient à $\mathcal{C}$, puis donne une équation de la tangente à $\mathcal{C}$ en $T$.

## Indices
1. La tangente en $T$ est orthogonale au rayon $[OT]$.
2. $\overrightarrow{OT}$ est donc un vecteur normal à la tangente.

## Étape clé
$M(x,y)$ est sur la tangente si et seulement si $\overrightarrow{OT}\cdot\overrightarrow{TM}=0$.

## Corrigé
$3^2+4^2=25$, donc $T\in\mathcal{C}$. Le centre est $O(0,0)$ et $\overrightarrow{OT}(3,4)$. Le point $M(x,y)$ appartient à la tangente en $T$ si et seulement si
$$
\overrightarrow{OT}\cdot\overrightarrow{TM}=3(x-3)+4(y-4)=0\iff 3x+4y-25=0.
$$
Vérification : la distance de $O$ à cette droite vaut $\frac{|-25|}{\sqrt{9+16}}=5$, égale au rayon.

## Erreurs fréquentes
- Prendre $(3,4)$ comme vecteur directeur de la tangente : il est normal.
- Écrire $3x+4y=0$, droite qui passe par $O$ et non par $T$.
