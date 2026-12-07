---
id: representations-parametriques-espace-calcul-1
type: calcul
titre: "Intersection avec un plan et perpendiculaire commune"
notions: [representations-parametriques-espace]
utilise: [produit-scalaire-espace]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '(5\,;\,5\,;\,0)\text{ ; distance }\frac{\sqrt3}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère de l'espace, $\mathcal{D}$ a pour représentation paramétrique $x=2+t$, $y=-1+2t$, $z=3-t$ ($t\in\mathbb{R}$) et $\mathcal{P}$ a pour équation $x+y+z=10$. Détermine le point d'intersection de $\mathcal{D}$ et $\mathcal{P}$.

Le repère est maintenant supposé orthonormé. Soit $\mathcal{D}'$ la droite $x=s$, $y=0$, $z=1+s$ ($s\in\mathbb{R}$). Montre que $\mathcal{D}$ et $\mathcal{D}'$ sont non coplanaires, détermine les points $M\in\mathcal{D}$ et $N\in\mathcal{D}'$ tels que $(MN)$ soit orthogonale à $\mathcal{D}$ et à $\mathcal{D}'$, puis montre que $MN$ est la plus petite distance entre un point de $\mathcal{D}$ et un point de $\mathcal{D}'$.

## Indices
1. Un point de $\mathcal{D}$ appartient à $\mathcal{P}$ si ses coordonnées vérifient l'équation du plan.
2. Tu obtiens une équation du premier degré en $t$.
3. Pour la perpendiculaire commune, écris $\overrightarrow{MN}$ avec deux paramètres $t$ et $s$, puis les deux conditions $\overrightarrow{MN}\cdot\vec u=0$ et $\overrightarrow{MN}\cdot\vec v=0$.

## Étape clé
$(2+t)+(-1+2t)+(3-t)=10$, soit $4+2t=10$.

## Corrigé
Le point de paramètre $t$ de $\mathcal{D}$ appartient à $\mathcal{P}$ si et seulement si
$$
(2+t)+(-1+2t)+(3-t)=10\iff 4+2t=10\iff t=3.
$$
L'équation a une unique solution : $\mathcal{D}$ et $\mathcal{P}$ sont sécants, en le point de paramètre $3$, c'est-à-dire $(5,5,0)$.

Vérification : $5+5+0=10$.

**Perpendiculaire commune.** $\mathcal{D}$ est dirigée par $\vec u(1,2,-1)$ et $\mathcal{D}'$ par $\vec v(1,0,1)$, non colinéaires. Un point commun vérifierait $2+t=s$, $-1+2t=0$, $3-t=1+s$ : la deuxième équation donne $t=\frac12$, la première $s=\frac52$, et la troisième $\frac52=\frac72$, impossible. Les droites ne sont ni parallèles ni sécantes : elles sont non coplanaires.

Avec $M(2+t,-1+2t,3-t)$ et $N(s,0,1+s)$, $\overrightarrow{MN}=(s-2-t,\ 1-2t,\ s-2+t)$, et
$$
\overrightarrow{MN}\cdot\vec u=2-6t,\qquad \overrightarrow{MN}\cdot\vec v=2s-4 .
$$
Les deux conditions donnent $t=\frac13$ et $s=2$ : $M\left(\frac73,-\frac13,\frac83\right)$, $N(2,0,3)$, $\overrightarrow{MN}=\left(-\frac13,\frac13,\frac13\right)$ et $MN=\frac{\sqrt3}{3}$.

**Minimalité.** Pour $P\in\mathcal{D}$ et $Q\in\mathcal{D}'$, $\overrightarrow{PQ}=\overrightarrow{PM}+\overrightarrow{MN}+\overrightarrow{NQ}$, où $\overrightarrow{PM}$ est colinéaire à $\vec u$ et $\overrightarrow{NQ}$ à $\vec v$, donc orthogonaux à $\overrightarrow{MN}$. Par bilinéarité,
$$
PQ^2=\big\|\overrightarrow{PM}+\overrightarrow{NQ}\big\|^2+MN^2\geq MN^2 .
$$
La distance entre les deux droites vaut donc $\frac{\sqrt3}{3}$, atteinte en $M$ et $N$.

## Erreurs fréquentes
- Donner $t=3$ comme réponse au lieu des coordonnées du point.
- Se tromper de signe en développant $(3-t)$.
