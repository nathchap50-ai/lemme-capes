---
id: applications-affines-vf-1
type: vrai-faux
titre: "Une application affine conserve-t-elle les distances ?"
notions: [applications-affines]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: [capes-ext-bac3-2027]
confusions: [affine-conserve-distances]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : une application affine bijective du plan conserve les distances.

## Indices
1. Pense aux homothéties.
2. Qu'est-ce qu'une application affine conserve à coup sûr ?

## Étape clé
L'homothétie de rapport $2$ est affine et bijective.

## Corrigé
**Faux.** L'homothétie $h$ de centre $O$ et de rapport $2$ est affine (partie linéaire $2\,\mathrm{id}$) et bijective, mais $h(A)h(B)=2AB\neq AB$ dès que $A\neq B$.

Autre exemple : $(x,y)\mapsto(x,2y)$ (affinité orthogonale) ne conserve ni les distances ni les angles. Une application affine conserve l'alignement, le parallélisme, les barycentres et les rapports de longueurs sur une même droite ; celles qui conservent les distances sont les isométries.

## Erreurs fréquentes
- Confondre « affine » et « isométrie ».
- Croire qu'une application qui conserve les milieux conserve aussi les longueurs.
