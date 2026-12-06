---
id: somme-directe-vf-1
type: vrai-faux
titre: "Simplifier une somme directe"
notions: [somme-directe]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [supplementaire-unique]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $F$, $G$, $H$ sont des sous-espaces de $E$ tels que $E=F\oplus G$ et $E=F\oplus H$, alors $G=H$.

## Indices
1. Travaille dans $\mathbb{R}^2$ avec des droites.
2. Combien une droite de $\mathbb{R}^2$ a-t-elle de supplémentaires ?

## Étape clé
On ne « simplifie » pas par $F$ : seule la dimension est commune à tous les supplémentaires.

## Corrigé
**Faux.** Dans $\mathbb{R}^2$, prenons $F=\operatorname{Vect}\big((1,0)\big)$, $G=\operatorname{Vect}\big((0,1)\big)$, $H=\operatorname{Vect}\big((1,1)\big)$. Comme $(0,1)\notin F$ et $(1,1)\notin F$, on a $F\cap G=F\cap H=\{0\}$, et les dimensions valent $1+1=2$ : $\mathbb{R}^2=F\oplus G=F\oplus H$. Pourtant $G\neq H$.

Ce qui est vrai en dimension finie : $\dim G=\dim H=\dim E-\dim F$, et $G$ et $H$ sont isomorphes.

## Erreurs fréquentes
- Raisonner comme dans un groupe, en « simplifiant » par $F$.
