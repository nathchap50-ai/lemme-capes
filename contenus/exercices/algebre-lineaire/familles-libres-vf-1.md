---
id: familles-libres-vf-1
type: vrai-faux
titre: "Libre deux à deux, libre tout court ?"
notions: [familles-libres]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [deux-a-deux-non-colineaires-donc-libre]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si les familles $(u,v)$, $(v,w)$ et $(u,w)$ sont libres, alors la famille $(u,v,w)$ est libre.

## Indices
1. Que veut dire « $(u,v)$ libre » pour deux vecteurs ?
2. Cherche dans $\mathbb{R}^2$ : trois vecteurs d'un plan sont-ils libres ?

## Étape clé
Pour deux vecteurs, « libre » équivaut à « non colinéaires » ; pour trois vecteurs ou plus, aucun critère deux à deux ne suffit.

## Corrigé
**Faux.** Dans $\mathbb{R}^2$, prenons $u=(1,0)$, $v=(0,1)$, $w=(1,1)$. Les trois familles $(u,v)$, $(v,w)$, $(u,w)$ sont formées de deux vecteurs non colinéaires, donc libres. Mais $u+v-w=0$ : la famille $(u,v,w)$ est liée.

Plus généralement, on verra que dans un espace de dimension $2$, toute famille de trois vecteurs est liée ([[bases-dimension]]).

## Erreurs fréquentes
- Étendre à trois vecteurs le critère de colinéarité.
