---
id: entiers-naturels-demo-1
type: demonstration
titre: "Du principe de récurrence au bon ordre"
notions: [entiers-naturels]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [partie-vide-oubliee]
origine: lemme
relecture: a-relire
---

## Énoncé
On admet le principe de récurrence et les propriétés usuelles de l'ordre de $\mathbb{N}$ (en particulier : il n'y a aucun entier strictement compris entre $n$ et $n + 1$). Soit $A$ une partie de $\mathbb{N}$ **sans plus petit élément**. Montre que $A = \varnothing$. En déduire la propriété de bon ordre.

## Indices
1. Pour $n \in \mathbb{N}$, considère l'assertion $P(n)$ : « aucun des entiers $0, 1, \dots, n$ n'appartient à $A$ ».
2. Pour l'initialisation : si $0 \in A$, que serait $0$ pour $A$ ?
3. Pour l'hérédité : si $0, \dots, n \notin A$ et $n + 1 \in A$, que serait $n + 1$ pour $A$ ?

## Étape clé
Choisir une assertion qui porte sur **tous** les entiers de $0$ à $n$ (récurrence forte déguisée) ; avec « $n \notin A$ » seule, l'hérédité ne passe pas.

## Corrigé
Pour $n \in \mathbb{N}$, notons $P(n)$ : « pour tout $k \in \llbracket 0, n \rrbracket$, $k \notin A$ ».

**Initialisation.** Si $0 \in A$, alors $0$ est le plus petit élément de $A$, puisque $0 \leq k$ pour tout entier $k$ : contradiction. Donc $0 \notin A$, et $P(0)$ est vraie.

**Hérédité.** Soit $n \in \mathbb{N}$ tel que $P(n)$ soit vraie. Supposons $n + 1 \in A$. Tout élément $a$ de $A$ vérifie $a \notin \llbracket 0, n \rrbracket$, donc $a \geq n + 1$ (il n'y a pas d'entier entre $n$ et $n + 1$). Ainsi $n + 1$ serait le plus petit élément de $A$ : contradiction. Donc $n + 1 \notin A$ et, avec $P(n)$, $P(n + 1)$ est vraie.

**Conclusion.** Par récurrence, $P(n)$ est vraie pour tout $n$ ; en particulier aucun entier $n$ n'appartient à $A$ : $A = \varnothing$.

**Bon ordre.** Par contraposée : toute partie non vide de $\mathbb{N}$ admet un plus petit élément.

## Erreurs fréquentes
- Prendre $P(n)$ : « $n \notin A$ », dont l'hérédité ne se démontre pas.
- Oublier que l'énoncé démontré est une contraposée, et conclure sans la reformuler.
