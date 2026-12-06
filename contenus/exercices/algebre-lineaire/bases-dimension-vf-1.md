---
id: bases-dimension-vf-1
type: vrai-faux
titre: "Trois vecteurs non colinéaires en dimension 3"
notions: [bases-dimension]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [deux-a-deux-non-colineaires-donc-libre, n-vecteurs-donc-base]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un espace vectoriel de dimension $3$, toute famille de trois vecteurs deux à deux non colinéaires est une base.

## Indices
1. Trois vecteurs d'un même plan peuvent-ils être deux à deux non colinéaires ?
2. Essaie dans $\mathbb{R}^3$ avec trois vecteurs de troisième coordonnée nulle.

## Étape clé
En dimension $3$, trois vecteurs forment une base si et seulement s'ils sont libres ; « deux à deux non colinéaires » est plus faible que « libres ».

## Corrigé
**Faux.** Dans $\mathbb{R}^3$, les vecteurs $(1,0,0)$, $(0,1,0)$ et $(1,1,0)$ sont deux à deux non colinéaires, mais le troisième est la somme des deux premiers : la famille est liée, ce n'est pas une base. Les trois vecteurs sont dans le plan $z=0$.

## Erreurs fréquentes
- Confondre « deux à deux non colinéaires » et « libre ».
