---
id: relations-ordre-ce-1
type: contre-exemple
titre: "Une partie finie sans plus grand élément"
notions: [relations-ordre]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [negation-ordre-partiel]
origine: lemme
relecture: a-relire
---

## Énoncé
Réfute l'affirmation : « dans un ensemble ordonné, toute partie finie non vide a un plus grand élément ». Pour quels ordres est-elle vraie ?

## Indices
1. Cherche dans un ordre partiel, par exemple l'inclusion ou la divisibilité.
2. Deux éléments non comparables suffisent.
3. Pour un ordre total, raisonne par récurrence sur le nombre d'éléments.

## Étape clé
Prendre deux éléments non comparables : aucun des deux ne majore l'autre.

## Corrigé
**Contre-exemple.** Dans $\mathcal{P}(\{1, 2\})$ ordonné par l'inclusion, $A = \{\{1\}, \{2\}\}$ est finie et non vide. Un plus grand élément de $A$ serait un élément de $A$ contenant les deux autres ; or $\{1\} \not\subset \{2\}$ et $\{2\} \not\subset \{1\}$. $A$ n'a pas de plus grand élément (sa borne supérieure est $\{1, 2\}$, qui n'est pas dans $A$).

Autre exemple : $\{4, 6\}$ dans $\mathbb{N}^*$ ordonné par la divisibilité.

**Pour un ordre total, c'est vrai**, par récurrence sur le cardinal $n \geq 1$. Un singleton $\{a\}$ a pour plus grand élément $a$. Si toute partie à $n$ éléments a un plus grand élément, soit $A$ à $n + 1$ éléments, $a \in A$ et $M$ le plus grand élément de $A \setminus \{a\}$ ; comme l'ordre est total, $a \preccurlyeq M$ ou $M \preccurlyeq a$, et le plus grand des deux est le plus grand élément de $A$.

## Erreurs fréquentes
- Chercher un contre-exemple dans $(\mathbb{R}, \leq)$ : l'ordre y est total, l'affirmation est vraie pour les parties finies.
- Confondre « pas de plus grand élément » et « pas de borne supérieure ».
