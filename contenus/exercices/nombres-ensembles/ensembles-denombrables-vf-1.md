---
id: ensembles-denombrables-vf-1
type: vrai-faux
titre: "Les parties finies de N"
notions: [ensembles-denombrables]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : l'ensemble $\mathcal{F}$ des parties **finies** de $\mathbb{N}$ est dénombrable. (On rappelle que $\mathcal{P}(\mathbb{N})$, lui, ne l'est pas.)

## Indices
1. À une partie finie $A$, associe un entier : pense à l'écriture binaire.
2. Considère $\Phi(A) = \sum_{k \in A} 2^k$, avec $\Phi(\varnothing) = 0$.
3. L'unicité de l'écriture en base $2$ donne la bijectivité.

## Étape clé
Reconnaître dans $\sum_{k \in A} 2^k$ l'écriture binaire d'un entier, dont les chiffres $1$ sont aux positions des éléments de $A$.

## Corrigé
**Vrai.** Pour $A \in \mathcal{F}$, posons $\Phi(A) = \sum_{k \in A} 2^k$ (somme finie, nulle si $A = \varnothing$).

- $\Phi$ est surjective sur $\mathbb{N}$ : tout entier $m$ s'écrit en base $2$, $m = \sum_{k \in A} 2^k$ où $A$ est l'ensemble (fini) des positions des chiffres égaux à $1$.
- $\Phi$ est injective : par unicité de l'écriture en base $2$, $\Phi(A)$ détermine l'ensemble des positions de ses chiffres $1$, c'est-à-dire $A$.

Donc $\Phi$ est une bijection de $\mathcal{F}$ sur $\mathbb{N}$, et $\mathcal{F}$ est dénombrable. Par exemple $\Phi(\{0, 2, 3\}) = 1 + 4 + 8 = 13$, qui s'écrit $1101$ en base $2$.

Ce n'est pas contradictoire avec la non-dénombrabilité de $\mathcal{P}(\mathbb{N})$ : c'est l'**ensemble** des parties infinies de $\mathbb{N}$, $\mathcal{P}(\mathbb{N}) \setminus \mathcal{F}$, qui n'est pas dénombrable (sinon $\mathcal{P}(\mathbb{N})$ serait réunion de deux ensembles dénombrables), alors que chaque partie infinie de $\mathbb{N}$, prise isolément, est dénombrable.

## Erreurs fréquentes
- Répondre « faux » par analogie avec $\mathcal{P}(\mathbb{N})$.
- Proposer $A \mapsto \mathrm{card}(A)$, qui n'est pas injective.
