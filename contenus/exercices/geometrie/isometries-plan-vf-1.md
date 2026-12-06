---
id: isometries-plan-vf-1
type: vrai-faux
titre: "La composée de deux réflexions"
notions: [isometries-plan]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un plan euclidien, la composée de deux réflexions vectorielles est une réflexion.

## Indices
1. Quel est le déterminant d'une réflexion ?
2. Quel est le déterminant d'une composée ?

## Étape clé
$\det(s\circ s')=\det s\times\det s'=1$.

## Corrigé
**Faux.** Une réflexion a pour déterminant $-1$, donc la composée de deux réflexions a pour déterminant $(-1)\times(-1)=1$ : c'est une rotation, jamais une réflexion. Par exemple, la réflexion d'axe $\mathbb{R}e_1$ suivie de celle d'axe $\mathbb{R}e_2$ donne $\mathrm{diag}(-1,1)\,\mathrm{diag}(1,-1)=-I_2$, la rotation d'angle $\pi$.

## Erreurs fréquentes
- Raisonner par analogie avec les symétries centrales, sans calcul.
- Oublier le cas où les deux réflexions sont égales : la composée est l'identité, rotation d'angle nul.
