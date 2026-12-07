---
id: cercle-equation-calcul-1
type: calcul
titre: "Tangentes à un cercle issues d'un point"
notions: [cercle-equation]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '3x+4y-25=0\text{ ; }4x-3y-25=0'
origine: lemme
relecture: a-relire
---

## Énoncé
En repère orthonormé, $\mathcal{C}$ est le cercle d'équation $x^2+y^2=25$.

1. Vérifie que $T(3,4)$ appartient à $\mathcal{C}$, puis donne une équation de la tangente à $\mathcal{C}$ en $T$.
2. Plus généralement, montre que la tangente à $\mathcal{C}$ en un point $T_0(x_0,y_0)$ de $\mathcal{C}$ a pour équation $x_0x+y_0y=25$.
3. Détermine toutes les tangentes à $\mathcal{C}$ passant par le point $P(7,1)$. Que remarques-tu ?

## Indices
1. La tangente en $T$ est orthogonale au rayon $[OT]$.
2. $\overrightarrow{OT}$ est donc un vecteur normal à la tangente.
3. Pour la question 3, cherche les points de contact $T_0(x_0,y_0)$ : ils vérifient deux équations.

## Étape clé
$M(x,y)$ est sur la tangente si et seulement si $\overrightarrow{OT}\cdot\overrightarrow{TM}=0$. Pour la question 3, on ne cherche pas la tangente par sa pente mais par son point de contact.

## Corrigé
**1.** $3^2+4^2=25$, donc $T\in\mathcal{C}$. Le centre est $O(0,0)$ et $\overrightarrow{OT}(3,4)$. Le point $M(x,y)$ appartient à la tangente en $T$ si et seulement si
$$
\overrightarrow{OT}\cdot\overrightarrow{TM}=3(x-3)+4(y-4)=0\iff 3x+4y-25=0.
$$
Vérification : la distance de $O$ à cette droite vaut $\frac{|-25|}{\sqrt{9+16}}=5$, égale au rayon.

**2.** De même, $M(x,y)$ est sur la tangente en $T_0$ si et seulement si $x_0(x-x_0)+y_0(y-y_0)=0$, soit $x_0x+y_0y=x_0^2+y_0^2=25$.

**3.** La tangente en $T_0(x_0,y_0)\in\mathcal{C}$ passe par $P$ si et seulement si $7x_0+y_0=25$. Les points de contact sont donc les solutions du système
$$
x_0^2+y_0^2=25,\qquad y_0=25-7x_0 .
$$
En substituant : $x_0^2+(25-7x_0)^2=25$, soit $50x_0^2-350x_0+600=0$, c'est-à-dire $x_0^2-7x_0+12=0$, d'où $x_0=3$ ou $x_0=4$. On obtient $T_0=(3,4)$ et $T_0=(4,-3)$, donc deux tangentes :
$$
3x+4y-25=0\qquad\text{et}\qquad 4x-3y-25=0 .
$$
Leurs vecteurs normaux $(3,4)$ et $(4,-3)$ sont orthogonaux : les deux tangentes issues de $P$ sont perpendiculaires. Ce n'est pas un hasard : $OP^2=50=2\times 25$, et les points d'où l'on voit le cercle sous un angle droit sont ceux du cercle de centre $O$ et de rayon $5\sqrt2$ (le quadrilatère $OT_1PT_2$ est alors un carré).

## Erreurs fréquentes
- Prendre $(3,4)$ comme vecteur directeur de la tangente : il est normal.
- Écrire $3x+4y=0$, droite qui passe par $O$ et non par $T$.
