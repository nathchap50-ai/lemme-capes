---
id: entiers-naturels-vf-1
type: vrai-faux
titre: "Bon ordre pour les parties minorées de Z"
notions: [entiers-naturels]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [bon-ordre-hors-de-n]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute partie non vide et minorée de $\mathbb{Z}$ admet un plus petit élément.

## Indices
1. Soit $m$ un minorant entier de $A$. Translate $A$ pour la ramener dans $\mathbb{N}$.
2. Considère $A' = \{a - m \mid a \in A\}$.
3. Une translation conserve l'ordre.

## Étape clé
Se ramener au bon ordre de $\mathbb{N}$ par la translation $a \mapsto a - m$, qui est croissante.

## Corrigé
**Vrai.** Soit $A \subset \mathbb{Z}$ non vide et minorée par un entier $m$ (un minorant réel $x$ donne le minorant entier $\lfloor x \rfloor$). Posons $A' = \{a - m \mid a \in A\}$ : c'est une partie non vide de $\mathbb{N}$, puisque $a - m \geq 0$ pour tout $a \in A$. Par le bon ordre, $A'$ a un plus petit élément $a_0 - m$, avec $a_0 \in A$. Pour tout $a \in A$, $a - m \geq a_0 - m$, donc $a \geq a_0$ : $a_0$ est le plus petit élément de $A$.

L'hypothèse « minorée » est indispensable : $\mathbb{Z}$ lui-même n'a pas de plus petit élément. Et le résultat est faux pour des parties minorées de $\mathbb{Q}$ : $\left\{\frac{1}{n} \mid n \in \mathbb{N}^*\right\}$ est minorée par $0$ sans plus petit élément.

## Erreurs fréquentes
- Répondre « faux » en pensant à $\mathbb{Z}$ entier, qui n'est pas minoré.
- Oublier de vérifier que $A'$ est bien inclus dans $\mathbb{N}$.
