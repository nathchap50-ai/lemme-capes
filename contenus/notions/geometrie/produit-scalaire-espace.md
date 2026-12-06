---
id: produit-scalaire-espace
titre: "Produit scalaire dans l'espace et orthogonalité"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[produit-scalaire-plan]]", "[[droites-plans-espace]]"]
ouvre_sur: ["[[produit-scalaire-abstrait]]"]
voir_aussi: ["[[representations-parametriques-espace]]", "[[projections-orthogonales]]", "[[orientation-produit-vectoriel]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $\vec u$ et $\vec v$ deux vecteurs de l'espace, et $A$, $B$, $C$ des points tels que $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AC}$. Les points $A$, $B$, $C$ sont dans un même plan, et l'on définit $\vec u\cdot\vec v$ comme le produit scalaire de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ calculé dans ce plan (voir [[produit-scalaire-plan]]) ; le résultat ne dépend pas des représentants choisis. On a ainsi $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.

- $\vec u$ et $\vec v$ sont **orthogonaux** si $\vec u\cdot\vec v=0$.
- Deux droites sont **orthogonales** si leurs vecteurs directeurs le sont ; elles sont **perpendiculaires** si de plus elles sont sécantes.
- Un vecteur $\vec n\neq\vec 0$ est **normal** à un plan s'il est orthogonal à tous les vecteurs de ce plan.

## Énoncé

1. **Coordonnées.** Dans un repère **orthonormé**, $\vec u\cdot\vec v=xx'+yy'+zz'$ et $\|\vec u\|=\sqrt{x^2+y^2+z^2}$.
2. **Droite orthogonale à un plan.** Une droite est orthogonale à un plan si et seulement si elle est orthogonale à **deux droites sécantes** de ce plan ; elle est alors orthogonale à toutes les droites du plan.
3. **Équation cartésienne d'un plan.** Le plan passant par $A$ et de vecteur normal $\vec n\begin{pmatrix}a\\b\\c\end{pmatrix}$ est l'ensemble des $M$ tels que $\overrightarrow{AM}\cdot\vec n=0$ ; il a une équation $ax+by+cz+d=0$. Réciproquement, avec $(a,b,c)\neq(0,0,0)$, une telle équation définit un plan de vecteur normal $\vec n$.
4. **Projeté orthogonal, distance.** Le projeté orthogonal $H$ d'un point $M$ sur un plan $\mathcal{P}$ est le point de $\mathcal{P}$ le plus proche de $M$ ; pour $\mathcal{P}:ax+by+cz+d=0$, $MH=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$.

En terminale (spécialité), le produit scalaire de l'espace prolonge celui du plan ; il sert à établir orthogonalités, équations de plans et projetés orthogonaux.

## Exemples et contre-exemples

- Plan passant par $A(1,0,2)$ de vecteur normal $\vec n(2,-1,3)$ : $2(x-1)-(y-0)+3(z-2)=0$, soit $2x-y+3z-8=0$.
- Distance de $O$ à ce plan : $\frac{|-8|}{\sqrt{4+1+9}}=\frac{8}{\sqrt{14}}$.
- Dans un cube $ABCDEFGH$ (face $ABCD$ en bas, $E$ au-dessus de $A$), $(AE)$ et $(BC)$ sont orthogonales sans être perpendiculaires : elles ne se coupent pas.

## Erreurs classiques

- Conclure qu'une droite est orthogonale à un plan parce qu'elle est orthogonale à **une** droite du plan, ou à deux droites parallèles du plan.
- Confondre « orthogonales » et « perpendiculaires » dans l'espace.
- Penser que deux droites orthogonales à une même troisième sont parallèles.
- Utiliser la formule en coordonnées dans un repère non orthonormé.

## À l'oral

Leçon 13 (droites et plans de l'espace) ; leçon 19 pour le passage du plan à l'espace.
