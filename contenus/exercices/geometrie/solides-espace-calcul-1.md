---
id: solides-espace-calcul-1
type: calcul
titre: "Sections planes d'une boule et d'un cube"
notions: [solides-espace]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: [sphere-et-boule]
reponse: '144\pi\ ;\ \frac{3\sqrt{3}}{4}a^2'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Une boule de centre $O$ et de rayon $13$ cm est coupée par un plan situé à $5$ cm de $O$. Calcule l'aire, en cm², de la section obtenue.
2. Un cube a pour arête $a$. Démontre que le plan médiateur d'une de ses grandes diagonales le coupe selon un hexagone régulier, et calcule l'aire de cet hexagone.

## Indices
1. Soit $H$ le projeté orthogonal de $O$ sur le plan et $M$ un point du bord de la section : quelle est la nature du triangle $OHM$ ?
2. La section d'une boule est un disque.
3. Place le cube dans un repère : sommets à coordonnées dans $\{0, a\}$, grande diagonale de $(0,0,0)$ à $(a,a,a)$. Le plan médiateur a pour équation $x + y + z = \frac{3a}{2}$ ; cherche ses points sur les arêtes.

## Étape clé
$HM^2=OM^2-OH^2=169-25$.

## Corrigé
**1.** Soit $H$ le projeté orthogonal de $O$ sur le plan : $OH=5$. Pour tout point $M$ de la sphère situé dans le plan, le triangle $OHM$ est rectangle en $H$, donc $HM^2=13^2-5^2=144$ et $HM=12$. La section de la sphère est le cercle de centre $H$ et de rayon $12$ ; celle de la boule est le disque correspondant, d'aire
$$
\pi\times 12^2=144\pi\text{ cm}^2\approx 452{,}4\text{ cm}^2.
$$

**2.** Dans un repère orthonormé, prenons les sommets du cube à coordonnées dans $\{0, a\}$ et la grande diagonale de $(0,0,0)$ à $(a,a,a)$. Le plan médiateur est l'ensemble des points équidistants de ces deux sommets : $x^2 + y^2 + z^2 = (x-a)^2 + (y-a)^2 + (z-a)^2$, soit $x + y + z = \frac{3a}{2}$. Sur une arête, une coordonnée $t$ parcourt $[0, a]$ et les deux autres sont fixées dans $\{0, a\}$, de somme $s \in \{0, a, 2a\}$ ; l'équation $t = \frac{3a}{2} - s$ a une solution dans $[0, a]$ seulement si $s = a$, et alors $t = \frac a2$. Le plan coupe donc exactement six arêtes, en leurs milieux :
$$
\left(\tfrac a2, a, 0\right),\ \left(a, \tfrac a2, 0\right),\ \left(a, 0, \tfrac a2\right),\ \left(\tfrac a2, 0, a\right),\ \left(0, \tfrac a2, a\right),\ \left(0, a, \tfrac a2\right).
$$
La section, intersection d'un convexe et d'un plan, est l'enveloppe convexe de ces points : un hexagone, dont les sommets sont dans cet ordre. Chacun est à la distance $\frac{a\sqrt2}{2}$ du centre $\Omega\left(\frac a2, \frac a2, \frac a2\right)$ du cube, et deux sommets consécutifs sont aussi à la distance $\frac{a\sqrt2}{2}$ l'un de l'autre. L'hexagone est donc formé de six triangles équilatéraux de côté $c = \frac{a\sqrt2}{2}$ de sommet commun $\Omega$ : il est régulier, et son aire vaut
$$
6 \times \frac{\sqrt3}{4}c^2 = \frac{3\sqrt3}{2} \times \frac{a^2}{2} = \frac{3\sqrt3}{4}a^2.
$$

## Erreurs fréquentes
- Prendre le rayon de la boule ($13$) pour rayon de la section.
- Calculer $13-5=8$ au lieu d'appliquer le théorème de Pythagore.
