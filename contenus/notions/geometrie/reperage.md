---
id: reperage
titre: "Repérage dans le plan, dans l'espace, sur une sphère"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[vecteurs-plan]]"]
ouvre_sur: []
voir_aussi: ["[[equations-droites]]", "[[representations-parametriques-espace]]", "[[solides-espace]]", "[[complexes-geometrie]]"]
origine: lemme
relecture: a-relire
---

## Définition

- Un **repère du plan** est un triplet $(O;\vec\imath,\vec\jmath)$ formé d'un point $O$ et d'une base $(\vec\imath,\vec\jmath)$ ; tout point $M$ s'écrit de façon unique $\overrightarrow{OM}=x\vec\imath+y\vec\jmath$, et $(x,y)$ sont ses **coordonnées** (abscisse, ordonnée). Le repère est **orthonormé** si $\vec\imath\perp\vec\jmath$ et $\|\vec\imath\|=\|\vec\jmath\|=1$.
- Dans l'espace, un repère $(O;\vec\imath,\vec\jmath,\vec k)$ donne de même trois coordonnées (abscisse, ordonnée, cote).
- **Coordonnées polaires** : en repère orthonormé, un point $M\neq O$ s'écrit $M(r\cos\theta,r\sin\theta)$ avec $r=OM>0$ et $\theta$ une mesure de l'angle $(\vec\imath,\overrightarrow{OM})$.
- **Repérage sur la sphère** de centre $O$ et de rayon $R$ : un point est repéré par sa **longitude** $\varphi\in\,]-\pi,\pi]$ (angle mesuré dans le plan de l'équateur, depuis un méridien origine) et sa **latitude** $\lambda\in\left[-\frac\pi2,\frac\pi2\right]$ (angle avec le plan de l'équateur) ; ses coordonnées cartésiennes, dans un repère orthonormé adapté, sont $(R\cos\lambda\cos\varphi,\ R\cos\lambda\sin\varphi,\ R\sin\lambda)$.

## Énoncé

1. **Milieu** : dans tout repère, le milieu de $[AB]$ a pour coordonnées $\left(\frac{x_A+x_B}{2},\frac{y_A+y_B}{2}\right)$.
2. **Distance** : en repère **orthonormé**, $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ (et avec un troisième terme dans l'espace) ; c'est une conséquence du [[theoreme-pythagore]].
3. **Vecteurs** : $\overrightarrow{AB}$ a pour coordonnées $(x_B-x_A,y_B-y_A)$ dans tout repère.

Progression scolaire : droite graduée et repérage d'un nombre au cycle 3 ; repère du plan au cycle 4, puis repérage dans un pavé droit et sur la sphère terrestre (latitude, longitude) en fin de cycle 4 ; en seconde, coordonnées, milieu et distance ; en terminale, repérage dans l'espace.

## Exemples et contre-exemples

- $A(1,2)$, $B(4,6)$ en repère orthonormé : $AB=\sqrt{9+16}=5$.
- Dans le repère $(O;\vec\imath,\vec\jmath)$ avec $\|\vec\imath\|=\|\vec\jmath\|=1$ et $(\vec\imath,\vec\jmath)=\frac\pi3$, le point $M(1,1)$ vérifie $OM^2=1+1+2\cos\frac\pi3=3$, et non $2$.
- Deux villes de latitude $60°$ Nord sont sur un parallèle de rayon $R\cos60°=\frac R2$ ; si leurs longitudes diffèrent de $90°$, l'arc de parallèle qui les joint mesure $\frac{\pi R}{4}$, mais ce n'est pas le plus court chemin sur la sphère (qui suit un grand cercle).

## Erreurs classiques

- Utiliser la formule de distance dans un repère non orthonormé.
- Inverser abscisse et ordonnée, ou latitude et longitude ; croire que les parallèles sont des grands cercles (seul l'équateur en est un).
- Écrire les coordonnées de $\overrightarrow{AB}$ comme $(x_A-x_B,y_A-y_B)$.

## À l'oral

Leçon 12 (repérage) ; leçon 16 (solides) pour la sphère.
