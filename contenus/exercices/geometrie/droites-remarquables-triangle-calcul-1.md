---
id: droites-remarquables-triangle-calcul-1
type: calcul
titre: "Orthocentre, centre de gravité, centre du cercle circonscrit : la droite d'Euler"
notions: [droites-remarquables-triangle]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: [droites-remarquables-confondues]
reponse: 'H(1\,;\,1)\ ;\ O(2\,;\,1)\ ;\ G\left(\tfrac{5}{3}\,;\,1\right)'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Dans un repère orthonormé, $A(0,0)$, $B(4,0)$ et $C(1,3)$. Détermine les coordonnées de l'orthocentre $H$ du triangle $ABC$.
2. Détermine le centre $O$ du cercle circonscrit et le centre de gravité $G$, puis vérifie que $\overrightarrow{OH} = 3\,\overrightarrow{OG}$. Démontre enfin que, dans tout triangle, le point $H'$ défini par $\overrightarrow{OH'} = \overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}$ est l'orthocentre, et déduis-en la droite d'Euler.

## Indices
1. L'orthocentre est l'intersection de deux hauteurs.
2. La hauteur issue de $C$ est perpendiculaire à $(AB)$, qui est l'axe des abscisses.
3. Un vecteur normal à la hauteur issue de $A$ est $\overrightarrow{BC}$.
4. Pour la preuve générale, calcule $\overrightarrow{AH'}$ et fais apparaître le milieu $A'$ de $[BC]$ : $\overrightarrow{OB} + \overrightarrow{OC} = 2\,\overrightarrow{OA'}$.

## Étape clé
Hauteur issue de $C$ : $x=1$ ; hauteur issue de $A$ : $-3x+3y=0$.

## Corrigé
**1.**
- La hauteur issue de $C$ est perpendiculaire à $(AB)$ (l'axe des abscisses) et passe par $C$ : c'est la droite $x=1$.
- La hauteur issue de $A$ passe par $A$ et admet $\overrightarrow{BC}=(-3,3)$ pour vecteur normal : $-3x+3y=0$, soit $y=x$.

Leur intersection est $H(1,1)$.

Vérification avec la troisième hauteur, issue de $B$, de vecteur normal $\overrightarrow{AC}=(1,3)$ : $(x-4)+3y=0$, et $(1-4)+3\times 1=0$. Les trois hauteurs sont bien concourantes en $H$.

**2.** La médiatrice de $[AB]$ est $x = 2$ ; celle de $[AC]$ passe par $\left(\frac12, \frac32\right)$ avec le vecteur normal $\overrightarrow{AC} = (1, 3)$ : $x + 3y = 5$. D'où $O(2, 1)$ (contrôle : $OA^2 = OB^2 = OC^2 = 5$). Le centre de gravité est $G\left(\frac{0 + 4 + 1}{3}, \frac{0 + 0 + 3}{3}\right) = \left(\frac53, 1\right)$. Alors $\overrightarrow{OH} = (-1, 0)$ et $\overrightarrow{OG} = \left(-\frac13, 0\right)$ : on a bien $\overrightarrow{OH} = 3\,\overrightarrow{OG}$.
**Cas général.** Soit $A'$ le milieu de $[BC]$. Alors $\overrightarrow{AH'} = \overrightarrow{OH'} - \overrightarrow{OA} = \overrightarrow{OB} + \overrightarrow{OC} = 2\,\overrightarrow{OA'}$. Comme $O$ est sur la médiatrice de $[BC]$, $\overrightarrow{OA'}$ est nul ou orthogonal à $\overrightarrow{BC}$ ; donc $\overrightarrow{AH'} \cdot \overrightarrow{BC} = 0$ et $H'$ est sur la hauteur issue de $A$. De même pour $B$ et $C$ : $H'$ est sur les trois hauteurs, donc $H' = H$ (ce qui redémontre leur concourance). Enfin $G$ est l'isobarycentre, d'où $\overrightarrow{OG} = \frac13\left(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC}\right) = \frac13\,\overrightarrow{OH}$ : $O$, $G$, $H$ sont alignés.

## Erreurs fréquentes
- Prendre $\overrightarrow{BC}$ comme vecteur directeur (et non normal) de la hauteur issue de $A$.
- Calculer l'intersection de deux médianes ou de deux médiatrices.
