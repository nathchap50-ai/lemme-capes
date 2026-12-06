---
id: representations-parametriques-espace-vf-1
type: vrai-faux
titre: "Unicité d'une représentation paramétrique"
notions: [representations-parametriques-espace]
geste: rappeler
difficulte: 1
duree: 5
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : une droite de l'espace admet une unique représentation paramétrique.

## Indices
1. Une représentation dépend d'un point de la droite et d'un vecteur directeur.
2. Ces choix sont-ils uniques ?

## Étape clé
Changer de point ou de vecteur directeur change la représentation, pas la droite.

## Corrigé
**Faux.** La droite passant par $A(1,0,0)$ dirigée par $\vec u(1,1,1)$ admet les représentations
$$
x=1+t,\ y=t,\ z=t\qquad\text{et}\qquad x=3+2s,\ y=2+2s,\ z=2+2s,
$$
la seconde utilisant le point $(3,2,2)$ (paramètre $t=2$ de la première) et le vecteur directeur $2\vec u$. Le passage de l'une à l'autre se fait par $t=2+2s$.

Toute droite admet une infinité de représentations paramétriques.

## Erreurs fréquentes
- Conclure que deux représentations différentes décrivent deux droites différentes, sans tester un point et la colinéarité des vecteurs directeurs.
- Croire que le paramètre $t$ a une signification intrinsèque.
