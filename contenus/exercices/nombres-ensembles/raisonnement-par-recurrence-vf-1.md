---
id: raisonnement-par-recurrence-vf-1
type: vrai-faux
titre: "Une hérédité ne propage pas le faux"
notions: [raisonnement-par-recurrence]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [initialisation-oubliee]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P(n)$ une assertion dépendant de $n \in \mathbb{N}$. Vrai ou faux : si $P(0)$ est fausse et si, pour tout $n \in \mathbb{N}$, $P(n) \Rightarrow P(n+1)$, alors $P(n)$ est fausse pour tout $n \in \mathbb{N}$.

## Indices
1. L'implication $P(n) \Rightarrow P(n+1)$ est vraie dès que $P(n)$ est fausse.
2. Cherche une assertion fausse en $0$ et vraie ensuite.

## Étape clé
Comprendre que l'hérédité propage le vrai vers les rangs suivants, pas le faux.

## Corrigé
**Faux.** Prenons $P(n)$ : « $n \geq 1$ ». $P(0)$ est fausse. Pour tout $n$, si $n \geq 1$ alors $n + 1 \geq 1$ : l'hérédité est vraie. Pourtant $P(1)$ est vraie.

Pour conclure qu'une assertion est fausse à tous les rangs, il faudrait l'implication $\text{non}\,P(n) \Rightarrow \text{non}\,P(n+1)$, qui est la contraposée de $P(n+1) \Rightarrow P(n)$.

## Erreurs fréquentes
- Penser que l'hérédité « transmet » la valeur de vérité dans les deux sens.
- Conclure dans l'autre sens qu'une hérédité vérifiée suffit, sans initialisation : « $9$ divise $10^n + 1$ » est héréditaire et fausse pour tout $n$.
