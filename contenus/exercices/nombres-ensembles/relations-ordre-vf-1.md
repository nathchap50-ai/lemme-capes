---
id: relations-ordre-vf-1
type: vrai-faux
titre: "Symétrique et antisymétrique"
notions: [relations-ordre]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [antisymetrique-non-symetrique]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : sur un ensemble non vide $E$, une relation à la fois symétrique et antisymétrique est la relation d'égalité.

## Indices
1. Si $x \,\mathcal{R}\, y$, que donnent la symétrie puis l'antisymétrie ?
2. La relation vide est-elle symétrique ? antisymétrique ?
3. Quelle propriété manque pour obtenir l'égalité ?

## Étape clé
Montrer que $x \,\mathcal{R}\, y \Rightarrow x = y$, c'est-à-dire $\mathcal{R} \subset \{(x, x) \mid x \in E\}$, et remarquer que l'inclusion peut être stricte.

## Corrigé
**Faux.** La relation vide sur $E$ est symétrique et antisymétrique (les hypothèses ne sont jamais réalisées), mais ce n'est pas l'égalité puisque $E$ est non vide.

**Ce qui est vrai.** Si $\mathcal{R}$ est symétrique et antisymétrique et si $x \,\mathcal{R}\, y$, alors $y \,\mathcal{R}\, x$ par symétrie, puis $x = y$ par antisymétrie. Donc $\mathcal{R}$ est contenue dans la diagonale $\{(x, x) \mid x \in E\}$ : c'est l'égalité restreinte à une partie de $E$. Si de plus $\mathcal{R}$ est réflexive, c'est exactement l'égalité.

## Erreurs fréquentes
- Croire qu'une relation antisymétrique ne peut pas être symétrique.
- Oublier la réflexivité, comme pour les relations d'équivalence.
