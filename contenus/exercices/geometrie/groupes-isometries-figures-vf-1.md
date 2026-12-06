---
id: groupes-isometries-figures-vf-1
type: vrai-faux
titre: "Le groupe d'un rectangle est-il cyclique ?"
notions: [groupes-isometries-figures]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [diagonales-axes-de-symetrie]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : le groupe des isométries du plan qui conservent un rectangle non carré est un groupe cyclique.

## Indices
1. Liste ses éléments.
2. Quel est l'ordre de chacun ?

## Étape clé
Un groupe cyclique d'ordre $4$ contient un élément d'ordre $4$.

## Corrigé
**Faux.** Soit $ABCD$ un rectangle non carré de centre $O$. Ses isométries sont l'identité, la symétrie centrale de centre $O$, et les réflexions d'axes les deux médiatrices des côtés (les diagonales ne sont pas des axes, car $AB\neq AD$). Le groupe a $4$ éléments.

La symétrie centrale et les deux réflexions sont d'ordre $2$ : aucun élément n'est d'ordre $4$. Le groupe n'est donc pas cyclique ; il est isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$.

## Erreurs fréquentes
- Ajouter les réflexions d'axes les diagonales, ce qui donnerait $6$ éléments, nombre qui ne divise même pas l'ordre attendu.
- Confondre avec le groupe des rotations d'un carré, qui est cyclique d'ordre $4$.
