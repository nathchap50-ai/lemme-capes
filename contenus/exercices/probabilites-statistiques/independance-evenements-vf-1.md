---
id: independance-evenements-vf-1
type: vrai-faux
titre: "L'indépendance n'est pas transitive"
notions: [independance-evenements]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A$ et $B$ sont indépendants, et si $B$ et $C$ sont indépendants, alors $A$ et $C$ sont indépendants.

## Indices
1. Essaie $C=A$.
2. Un événement est indépendant de lui-même seulement si sa probabilité vaut $0$ ou $1$.

## Étape clé
Penser au cas extrême $C=A$, qui ramène la question à l'indépendance d'un événement avec lui-même.

## Corrigé
**Faux.** On lance deux fois une pièce équilibrée ; $A$ = « pile au premier lancer », $B$ = « pile au second lancer », et $C=A$. Alors $A$ et $B$ sont indépendants ($P(A\cap B)=\frac14=\frac12\cdot\frac12$), $B$ et $C=A$ aussi, mais
$$
P(A\cap C)=P(A)=\frac12\neq\frac14=P(A)P(C).
$$
Donc $A$ et $C$ ne sont pas indépendants.

## Erreurs fréquentes
- Raisonner sur une intuition de « relation » transitive : l'indépendance est une égalité numérique, sans propriété de transitivité.
