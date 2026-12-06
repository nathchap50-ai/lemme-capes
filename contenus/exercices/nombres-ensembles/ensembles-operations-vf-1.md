---
id: ensembles-operations-vf-1
type: vrai-faux
titre: "Simplifier dans une réunion et une intersection"
notions: [ensembles-operations]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$, $B$, $C$ des parties d'un ensemble $E$. Vrai ou faux : si $A \cup B = A \cup C$ **et** $A \cap B = A \cap C$, alors $B = C$.

## Indices
1. Chacune des deux hypothèses seule ne suffit pas : trouve des contre-exemples.
2. Montre $B \subset C$ : prends $x \in B$ et distingue $x \in A$ ou $x \notin A$.
3. Par symétrie des rôles de $B$ et $C$, l'autre inclusion suit.

## Étape clé
La disjonction de cas « $x \in A$ ou $x \notin A$ », chaque cas utilisant l'une des deux hypothèses.

## Corrigé
**Vrai.** Montrons $B \subset C$. Soit $x \in B$.

- Si $x \in A$, alors $x \in A \cap B = A \cap C$, donc $x \in C$.
- Si $x \notin A$, alors $x \in A \cup B = A \cup C$, et comme $x \notin A$, $x \in C$.

Donc $B \subset C$. Les hypothèses sont symétriques en $B$ et $C$, donc $C \subset B$ de la même façon, et $B = C$.

**Chaque hypothèse seule est insuffisante** : avec $A = E$ non vide, $B = \varnothing$, $C = E$, on a $A \cup B = A \cup C$ mais $B \neq C$ ; avec $A = \varnothing$, $B = \{1\}$, $C = \{2\}$, on a $A \cap B = A \cap C$ mais $B \neq C$.

## Erreurs fréquentes
- « Simplifier par $A$ » comme dans une égalité de nombres : il n'y a pas de soustraction des ensembles qui le permette.
- Oublier l'une des deux inclusions.
