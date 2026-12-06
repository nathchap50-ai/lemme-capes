---
id: complexes-geometrie
titre: "Nombres complexes et géométrie plane"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[complexes-argument]]"]
ouvre_sur: ["[[similitudes]]"]
voir_aussi: ["[[complexes-module-conjugue]]", "[[exponentielle-complexe]]", "[[transformations-du-plan]]", "[[alignement-intersection]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Le plan est muni d'un repère orthonormé direct $(O;\vec u,\vec v)$ ; au point $M(x,y)$ on associe son **affixe** $z=x+iy$. On note $a,b,c,\dots$ les affixes de $A,B,C,\dots$

1. **Distances et angles.** $AB=|b-a|$ et, pour $A\neq B$, $A\neq C$ : $(\overrightarrow{AB},\overrightarrow{AC})\equiv\arg\dfrac{c-a}{b-a}\pmod{2\pi}$ (voir [[complexes-argument]]).
2. **Alignement, orthogonalité.** Pour $A$, $B$, $C$ distincts : $A$, $B$, $C$ alignés $\iff\dfrac{c-a}{b-a}\in\mathbb{R}$ ; $(AB)\perp(AC)\iff\dfrac{c-a}{b-a}\in i\mathbb{R}$.
3. **Transformations usuelles** (écritures complexes) :
   - translation de vecteur d'affixe $t$ : $z\mapsto z+t$ ;
   - homothétie de centre $\omega$ et de rapport $k\in\mathbb{R}^*$ : $z\mapsto\omega+k(z-\omega)$ ;
   - rotation de centre $\omega$ et d'angle $\theta$ : $z\mapsto\omega+e^{i\theta}(z-\omega)$ ;
   - réflexion d'axe $(Ox)$ : $z\mapsto\bar z$.
4. **Similitudes.** Les applications $z\mapsto az+b$ ($a\in\mathbb{C}^*$, $b\in\mathbb{C}$) sont les similitudes directes ; les applications $z\mapsto a\bar z+b$ sont les similitudes indirectes (voir [[similitudes]]).

**Triangle équilatéral.** Avec $j=e^{2i\pi/3}$, le triangle $ABC$ est équilatéral direct si et seulement si $a+jb+j^2c=0$.

Au lycée, l'interprétation géométrique (module, argument, rotations) figure en terminale, option mathématiques expertes.

## Exemples et contre-exemples

- $a=1$, $b=3+i$, $c=5+2i$ : $\frac{c-a}{b-a}=\frac{4+2i}{2+i}=2\in\mathbb{R}$, donc $A$, $B$, $C$ sont alignés.
- La rotation de centre $\Omega(1)$ et d'angle $\frac{\pi}{2}$ s'écrit $z\mapsto 1+i(z-1)$ ; elle envoie $0$ sur $1-i$.
- $z\mapsto 2\bar z$ n'est pas une homothétie de centre $O$ : l'image de $i$ est $-2i$, et non $2i$. C'est la composée de la réflexion d'axe $(Ox)$ et de l'homothétie de centre $O$ et de rapport $2$, une similitude indirecte.

## Erreurs classiques

- Écrire l'angle $(\overrightarrow{AB},\overrightarrow{AC})$ comme $\arg\frac{b-a}{c-a}$ : l'ordre est inversé.
- Oublier de recentrer : la rotation de centre $\omega$ n'est pas $z\mapsto e^{i\theta}z+\omega$.
- Travailler dans un repère non orthonormé ou indirect, où modules et arguments ne représentent plus longueurs et angles orientés.

## À l'oral

Leçon 10 (nombres complexes et géométrie) et leçon 14 (transformations).
