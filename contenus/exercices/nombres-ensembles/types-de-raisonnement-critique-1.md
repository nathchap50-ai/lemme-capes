---
id: types-de-raisonnement-critique-1
type: critique
titre: "Une équation avec racine carrée"
notions: [types-de-raisonnement]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [synthese-oubliee]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout dans $\mathbb{R}$ l'équation $\sqrt{x + 2} = x$. Trouve la ligne fautive et donne l'ensemble des solutions.

## Raisonnement
1. Si $x$ est solution, alors en élevant au carré, $x + 2 = x^2$.
2. Donc $x^2 - x - 2 = 0$, c'est-à-dire $(x + 1)(x - 2) = 0$, soit $x = -1$ ou $x = 2$.
3. L'ensemble des solutions est donc $\{-1, 2\}$.

## Indices
1. Remplace $x$ par $-1$ dans l'équation de départ.
2. L'implication de la ligne 1 est-elle une équivalence ?
3. Quel est le signe de $\sqrt{x + 2}$ ?

## Étape clé
Les lignes 1 et 2 ne donnent que des conditions nécessaires ; il manque la synthèse.

## Corrigé
**La ligne 3 est fausse.** Élever au carré donne une implication, pas une équivalence : les lignes 1 et 2 montrent seulement que toute solution est dans $\{-1, 2\}$. Il faut vérifier les candidats.
- $x = -1$ : $\sqrt{1} = 1 \neq -1$, ce n'est pas une solution.
- $x = 2$ : $\sqrt{4} = 2$, c'est une solution.

L'ensemble des solutions est $\{2\}$.

On peut aussi raisonner par équivalences : $\sqrt{x + 2} = x \iff (x \geq 0 \text{ et } x + 2 = x^2)$, car une racine carrée est positive.

## Erreurs fréquentes
- Accuser la ligne 1 : l'implication est juste ; c'est la conclusion qui la traite comme une équivalence.
- Oublier la condition $x + 2 \geq 0$ ou $x \geq 0$ lorsqu'on raisonne par équivalences.
