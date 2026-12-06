---
id: droites-remarquables-triangle-vf-1
type: vrai-faux
titre: "Où est le centre du cercle circonscrit ?"
notions: [droites-remarquables-triangle]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : le centre du cercle circonscrit à un triangle est toujours situé à l'intérieur du triangle.

## Indices
1. Où est ce centre pour un triangle rectangle ?
2. Essaie un triangle ayant un angle obtus.

## Étape clé
Pour un triangle rectangle, le centre est au milieu de l'hypoténuse ; pour un triangle obtus, il sort du triangle.

## Corrigé
**Faux.** Prenons $A(0,0)$, $B(4,0)$ et $C(1,1)$. L'angle en $C$ est obtus, car $\overrightarrow{CA}\cdot\overrightarrow{CB}=(-1)(3)+(-1)(-1)=-2<0$.

- La médiatrice de $[AB]$ est la droite $x=2$.
- La médiatrice de $[AC]$ passe par $\left(\frac12,\frac12\right)$ et a pour vecteur normal $(1,1)$ : $x+y=1$.

Elles se coupent en $O(2,-1)$, et l'on vérifie $OA^2=OB^2=OC^2=5$. Ce point est sous l'axe des abscisses, alors que le triangle est au-dessus : il est extérieur au triangle.

En général, le centre est intérieur si le triangle a ses trois angles aigus, sur le milieu de l'hypoténuse s'il est rectangle, extérieur s'il a un angle obtus.

## Erreurs fréquentes
- Confondre avec le centre de gravité ou le centre du cercle inscrit, qui sont toujours intérieurs.
- Se contenter d'une figure sans calculer ni justifier.
