---
id: systemes-lineaires-vf-1
type: vrai-faux
titre: "Trois équations, quatre inconnues"
notions: [systemes-lineaires]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: [plus-inconnues-donc-solutions]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : un système linéaire de $3$ équations à $4$ inconnues réelles a toujours une infinité de solutions.

## Indices
1. La conclusion est-elle vraie pour un système homogène ?
2. Peut-on écrire deux équations contradictoires ?

## Étape clé
Distinguer système homogène (toujours compatible) et système avec second membre.

## Corrigé
**Faux.** Le système $x+y+z+t=0$, $x+y+z+t=1$, $x=0$ n'a aucune solution : les deux premières équations sont contradictoires.

Ce qui est vrai : un système **homogène** de $3$ équations à $4$ inconnues a une infinité de solutions (après échelonnement, au plus $3$ pivots pour $4$ inconnues : une inconnue au moins reste libre). Et un système compatible de ce type a lui aussi une infinité de solutions, de la forme $X_0+S_0$ où $S_0$ est l'ensemble des solutions du système homogène.

## Erreurs fréquentes
- Appliquer à un système quelconque un résultat propre aux systèmes homogènes.
