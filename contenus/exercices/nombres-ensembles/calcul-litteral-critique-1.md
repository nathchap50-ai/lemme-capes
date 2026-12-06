---
id: calcul-litteral-critique-1
type: critique
titre: "Une simplification qui perd une solution"
notions: [calcul-litteral]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [simplifier-par-expression-nulle]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
On résout dans $\mathbb{R}$ l'équation $(x - 1)(x + 2) = (x - 1)(2x - 3)$. Trouve la ligne fautive du raisonnement suivant et donne l'ensemble des solutions.

## Raisonnement
1. On simplifie les deux membres par $x - 1$ : $x + 2 = 2x - 3$.
2. On en déduit $x = 5$.
3. L'ensemble des solutions est $\{5\}$.

## Indices
1. Le nombre $1$ est-il solution de l'équation de départ ?
2. Diviser par $x - 1$ n'est permis que si $x - 1 \neq 0$.
3. Passe tout dans un membre et factorise.

## Étape clé
Remplacer la division par une expression qui peut s'annuler par une factorisation, puis appliquer la règle du produit nul.

## Corrigé
**La ligne 1 est fausse** : diviser par $x - 1$ suppose $x \neq 1$, cas qui n'est pas traité. Or $x = 1$ est solution : les deux membres valent $0$.

**Résolution correcte.**
$$
(x - 1)(x + 2) = (x - 1)(2x - 3) \iff (x - 1)\big[(x + 2) - (2x - 3)\big] = 0 \iff (x - 1)(5 - x) = 0 .
$$
Un produit est nul si et seulement si l'un de ses facteurs l'est : l'ensemble des solutions est $\{1, 5\}$.

On peut aussi garder la division, à condition de séparer les cas : si $x = 1$, l'égalité est vraie ; si $x \neq 1$, elle équivaut à $x + 2 = 2x - 3$, soit $x = 5$.

## Erreurs fréquentes
- Accuser la ligne 2 ou 3, qui découlent correctement de la ligne 1.
- Développer les deux membres pour obtenir une équation du second degré : c'est juste, mais plus long et source d'erreurs de calcul.
