---
id: droites-remarquables-triangle-calcul-1
type: calcul
titre: "Coordonnées d'un orthocentre"
notions: [droites-remarquables-triangle]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [droites-remarquables-confondues]
reponse: 'H(1\,;\,1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé, $A(0,0)$, $B(4,0)$ et $C(1,3)$. Détermine les coordonnées de l'orthocentre $H$ du triangle $ABC$.

## Indices
1. L'orthocentre est l'intersection de deux hauteurs.
2. La hauteur issue de $C$ est perpendiculaire à $(AB)$, qui est l'axe des abscisses.
3. Un vecteur normal à la hauteur issue de $A$ est $\overrightarrow{BC}$.

## Étape clé
Hauteur issue de $C$ : $x=1$ ; hauteur issue de $A$ : $-3x+3y=0$.

## Corrigé
- La hauteur issue de $C$ est perpendiculaire à $(AB)$ (l'axe des abscisses) et passe par $C$ : c'est la droite $x=1$.
- La hauteur issue de $A$ passe par $A$ et admet $\overrightarrow{BC}=(-3,3)$ pour vecteur normal : $-3x+3y=0$, soit $y=x$.

Leur intersection est $H(1,1)$.

Vérification avec la troisième hauteur, issue de $B$, de vecteur normal $\overrightarrow{AC}=(1,3)$ : $(x-4)+3y=0$, et $(1-4)+3\times 1=0$. Les trois hauteurs sont bien concourantes en $H$.

## Erreurs fréquentes
- Prendre $\overrightarrow{BC}$ comme vecteur directeur (et non normal) de la hauteur issue de $A$.
- Calculer l'intersection de deux médianes ou de deux médiatrices.
