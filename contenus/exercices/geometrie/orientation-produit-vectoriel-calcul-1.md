---
id: orientation-produit-vectoriel-calcul-1
type: calcul
titre: "Aire d'un triangle, volume d'un tétraèdre, distance à un plan"
notions: [orientation-produit-vectoriel]
utilise: [produit-scalaire-espace]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [produit-vectoriel-hors-base-orthonormee-directe]
reponse: '\frac{7}{2}\text{ ; }V=1\text{ ; }d=\frac67'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé direct de l'espace, $A(1,0,0)$, $B(0,2,0)$ et $C(0,0,3)$. 
1. Calcule l'aire du triangle $ABC$.
2. Calcule le volume du tétraèdre $OABC$ à l'aide d'un produit mixte, puis déduis-en la distance de $O$ au plan $(ABC)$. Vérifie ce résultat avec une équation du plan.

## Indices
1. L'aire du triangle est la moitié de celle du parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Calcule $\overrightarrow{AB}\wedge\overrightarrow{AC}$ en coordonnées.
3. Pour la question 2, le volume d'un tétraèdre vaut le sixième du volume du parallélépipède construit sur trois arêtes issues d'un même sommet, et aussi $\frac13\times$ aire de la base $\times$ hauteur.

## Étape clé
$\overrightarrow{AB}\wedge\overrightarrow{AC}=(6,3,2)$, de norme $7$.

## Corrigé
**1.** $\overrightarrow{AB}(-1,2,0)$ et $\overrightarrow{AC}(-1,0,3)$. Dans la base orthonormée directe,
$$
\overrightarrow{AB}\wedge\overrightarrow{AC}=\big(2\times 3-0\times 0,\ 0\times(-1)-(-1)\times 3,\ (-1)\times 0-2\times(-1)\big)=(6,3,2).
$$
Sa norme vaut $\sqrt{36+9+4}=7$, aire du parallélogramme. L'aire du triangle est donc $\frac72$.

Au passage, $(6,3,2)$ est normal au plan $(ABC)$, d'équation $6x+3y+2z=6$, qui passe bien par $A$, $B$, $C$.

**2.** Le volume du parallélépipède construit sur $\overrightarrow{OA}$, $\overrightarrow{OB}$, $\overrightarrow{OC}$ est
$$
\left|\big[\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC}\big]\right|=\left|\det\begin{pmatrix}1&0&0\\0&2&0\\0&0&3\end{pmatrix}\right|=6,
$$
et le tétraèdre en occupe le sixième : $V=1$. Avec la base $ABC$, d'aire $\frac72$, et la hauteur $h$ issue de $O$, $V=\frac13\times\frac72\times h$, donc $h=\frac67$.

Vérification : le plan $(ABC)$ a pour équation $6x+3y+2z-6=0$, et la distance de $O$ à ce plan vaut $\frac{|-6|}{\sqrt{36+9+4}}=\frac67$.

## Erreurs fréquentes
- Oublier le facteur $\frac12$ entre parallélogramme et triangle.
- Se tromper dans l'ordre des termes de la deuxième coordonnée, $x_3y_1-x_1y_3$.
