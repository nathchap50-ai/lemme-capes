---
id: droites-remarquables-triangle
titre: "Droites remarquables du triangle et concourance"
domaine: geometrie
programmes: [licence, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[angle-inscrit-angle-au-centre]]", "[[constructions-geometriques]]"]
voir_aussi: ["[[barycentres]]", "[[relations-metriques-triangle]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $ABC$ un triangle non aplati.

- **Médiatrice** d'un côté : droite perpendiculaire au côté en son milieu ; c'est l'ensemble des points équidistants des deux extrémités.
- **Médiane** issue de $A$ : droite passant par $A$ et le milieu $A'$ de $[BC]$.
- **Hauteur** issue de $A$ : droite passant par $A$ et perpendiculaire à $(BC)$.
- **Bissectrice intérieure** de l'angle en $A$ : droite qui partage l'angle $\widehat{BAC}$ en deux angles égaux ; les points de l'intérieur de l'angle situés sur elle sont exactement ceux qui sont équidistants des droites $(AB)$ et $(AC)$.

## Énoncé

1. Les trois **médiatrices** sont concourantes en $O$, centre du **cercle circonscrit** (car $OA=OB$ et $OB=OC$ entraînent $OA=OC$).
2. Les trois **médianes** sont concourantes en $G$, **centre de gravité** (isobarycentre de $A$, $B$, $C$), et $\overrightarrow{AG}=\frac23\overrightarrow{AA'}$ (voir [[barycentres]]).
3. Les trois **hauteurs** sont concourantes en $H$, l'**orthocentre** : ce sont les médiatrices du triangle dont $ABC$ est le triangle des milieux.
4. Les trois **bissectrices intérieures** sont concourantes en $I$, centre du **cercle inscrit** (équidistant des trois côtés). La bissectrice intérieure en $A$ et les bissectrices extérieures en $B$ et $C$ concourent aussi (centre d'un cercle exinscrit).

**Droite d'Euler** : $\overrightarrow{OH}=3\,\overrightarrow{OG}$ ; si le triangle n'est pas équilatéral, $O$, $G$, $H$ sont distincts et alignés. Dans un triangle équilatéral, les quatre points $O$, $G$, $H$, $I$ sont confondus.

Au collège (cycle 4), médiatrices et hauteurs sont définies et leur concourance utilisée ; la caractérisation de la médiatrice comme lieu des points équidistants est démontrée.

## Exemples et contre-exemples

- Triangle rectangle en $A$ : l'orthocentre est $A$ et le centre du cercle circonscrit est le milieu de l'hypoténuse $[BC]$.
- Triangle obtus : l'orthocentre et le centre du cercle circonscrit sont à l'extérieur du triangle, alors que $G$ et $I$ sont toujours à l'intérieur.
- Pour $A(0,0)$, $B(4,0)$, $C(0,2)$ : $G=\left(\frac43,\frac23\right)$, $O=(2,1)$, $H=A$ ; on vérifie $\overrightarrow{OH}=(-2,-1)=3\overrightarrow{OG}=3\left(-\frac23,-\frac13\right)$.

## Erreurs classiques

- Confondre médiane et médiatrice, ou hauteur et médiatrice.
- Croire que la bissectrice issue de $A$ passe par le milieu de $[BC]$ : elle coupe $[BC]$ en $D$ tel que $\frac{DB}{DC}=\frac{AB}{AC}$.
- Affirmer qu'une hauteur est toujours à l'intérieur du triangle, ou démontrer la concourance sur une figure particulière.

## À l'oral

Leçon 15 (relations dans le triangle), leçon 21 (constructions) et leçon 23 (intersection, concourance) ; à l'oral bac+3, la démonstration de la concourance des hauteurs est un attendu classique.
