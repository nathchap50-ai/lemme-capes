---
id: produit-scalaire-plan
titre: "Produit scalaire dans le plan"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[vecteurs-plan]]", "[[theoreme-pythagore]]"]
ouvre_sur: ["[[relations-metriques-triangle]]", "[[cercle-equation]]", "[[produit-scalaire-espace]]"]
voir_aussi: ["[[cauchy-schwarz]]", "[[equations-droites]]", "[[projections-orthogonales]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $\vec u$ et $\vec v$ deux vecteurs du plan. Les définitions suivantes sont équivalentes et sont toutes utilisées en classe de première (spécialité).

- **Par les normes** : $\vec u\cdot\vec v=\frac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$.
- **Par le cosinus** : si $\vec u$ et $\vec v$ sont non nuls, $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ ; sinon $\vec u\cdot\vec v=0$.
- **Par projection** : si $\vec u=\overrightarrow{AB}\neq\vec0$, $\vec v=\overrightarrow{AC}$ et $H$ est le projeté orthogonal de $C$ sur $(AB)$, alors $\vec u\cdot\vec v=\overrightarrow{AB}\cdot\overrightarrow{AH}$, égal à $AB\times AH$ si $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de même sens, à $-AB\times AH$ sinon.
- **En coordonnées** dans une base **orthonormée** : $\vec u\cdot\vec v=xx'+yy'$.

## Énoncé

1. Le produit scalaire est bilinéaire et symétrique, et $\vec u\cdot\vec u=\|\vec u\|^2$.
2. $\vec u\cdot\vec v=0$ si et seulement si $\vec u$ et $\vec v$ sont orthogonaux (le vecteur nul est orthogonal à tout vecteur).
3. **Formule d'Al-Kashi** : dans un triangle $ABC$, avec $a=BC$, $b=CA$, $c=AB$, on a $a^2=b^2+c^2-2bc\cos\widehat{A}$ (voir [[relations-metriques-triangle]]).
4. **Lignes de niveau.** Pour $A\neq B$ et $I$ le milieu de $[AB]$ : $\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-\frac{AB^2}{4}$ ; l'ensemble des $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le cercle de diamètre $[AB]$ (voir [[cercle-equation]]).

## Exemples et contre-exemples

- $\vec u(3,1)$ et $\vec v(-1,3)$ en base orthonormée : $\vec u\cdot\vec v=-3+3=0$, vecteurs orthogonaux.
- Triangle $ABC$ avec $AB=4$, $AC=3$, $\widehat{BAC}=60°$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=4\times3\times\frac12=6$ et $BC^2=16+9-12=13$.
- Avec $\vec u\neq\vec 0$, $\vec u\cdot\vec v=\vec u\cdot\vec w$ n'entraîne pas $\vec v=\vec w$ : seulement $\vec u\perp(\vec v-\vec w)$.

## Erreurs classiques

- « Simplifier » par un vecteur dans une égalité de produits scalaires.
- Appliquer $xx'+yy'$ dans une base non orthonormée.
- Oublier le signe dans la formule de projection quand l'angle est obtus.
- Écrire $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|$ sans cosinus, ou confondre $\vec u^2$ et $\|\vec u\|$.

## À l'oral

Leçon 19 (produit scalaire dans le plan) ; aussi leçon 15 (relations métriques dans le triangle).
