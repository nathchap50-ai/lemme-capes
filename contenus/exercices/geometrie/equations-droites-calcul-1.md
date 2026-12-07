---
id: equations-droites-calcul-1
type: calcul
titre: "Distance à une droite et bissectrices"
notions: [equations-droites]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: '2\text{ ; }x+7y-15=0\text{ et }7x-y+15=0'
origine: lemme
relecture: a-relire
---

## Énoncé
Le plan est muni d'un repère orthonormé.

1. Calcule la distance du point $A(1,2)$ à la droite $\mathcal{D}$ d'équation $3x-4y+15=0$.
2. On admet que l'ensemble des points équidistants de deux droites sécantes est la réunion de leurs deux bissectrices. Soit $\Delta$ la droite d'équation $4x+3y=0$. Vérifie que $\mathcal{D}$ et $\Delta$ sont sécantes, détermine une équation de chacune de leurs bissectrices et vérifie que celles-ci sont perpendiculaires.

## Indices
1. La formule fait intervenir $|ax_0+by_0+c|$ et $\sqrt{a^2+b^2}$.
2. Pourquoi faut-il un repère orthonormé ?
3. Pour la question 2, écris $d(M,\mathcal{D})=d(M,\Delta)$ ; les deux dénominateurs sont égaux.

## Étape clé
$d(A,\mathcal{D})=\frac{|3\times 1-4\times 2+15|}{\sqrt{3^2+4^2}}$. Pour la question 2, $|X|=|Y|\iff X=Y$ ou $X=-Y$ donne les deux bissectrices d'un coup.

## Corrigé
**1.** Le repère est orthonormé, donc
$$
d(A,\mathcal{D})=\frac{|3-8+15|}{\sqrt{9+16}}=\frac{10}{5}=2.
$$
Interprétation : le projeté orthogonal $H$ de $A$ sur $\mathcal{D}$ vérifie $AH=2$, et le cercle de centre $A$ et de rayon $2$ est tangent à $\mathcal{D}$.

**2.** Avec $3\times 3-4\times(-4)=25\neq 0$, les droites ne sont pas parallèles : elles sont sécantes. Pour $M(x,y)$, comme $\sqrt{3^2+4^2}=\sqrt{4^2+3^2}=5$,
$$
d(M,\mathcal{D})=d(M,\Delta)\iff|3x-4y+15|=|4x+3y|\iff 3x-4y+15=4x+3y\ \text{ ou }\ 3x-4y+15=-(4x+3y).
$$
Les bissectrices ont donc pour équations $x+7y-15=0$ et $7x-y+15=0$. Leurs vecteurs normaux $(1,7)$ et $(7,-1)$ vérifient $1\times 7+7\times(-1)=0$ : elles sont perpendiculaires. Contrôle : toutes deux passent par le point d'intersection $\left(-\frac95,\frac{12}5\right)$ de $\mathcal{D}$ et $\Delta$.

## Erreurs fréquentes
- Oublier la valeur absolue et obtenir un nombre qui pourrait être négatif.
- Diviser par $a^2+b^2=25$ au lieu de $\sqrt{a^2+b^2}=5$.
