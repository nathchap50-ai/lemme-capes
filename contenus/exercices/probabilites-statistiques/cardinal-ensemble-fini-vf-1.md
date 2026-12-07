---
id: cardinal-ensemble-fini-vf-1
type: vrai-faux
titre: "Cardinaux qui s'additionnent"
notions: [cardinal-ensemble-fini]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [reunion-sans-intersection]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $A$ et $B$ sont deux parties finies d'un ensemble $E$ telles que $\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)$, alors $A$ et $B$ sont disjointes.

## Indices
1. Compare l'égalité donnée avec la formule générale du cardinal d'une réunion.
2. Qu'en déduis-tu sur $\operatorname{card}(A\cap B)$ ?
3. Quel est le seul ensemble de cardinal $0$ ?

## Étape clé
Passer de « $\operatorname{card}(A\cap B)=0$ » à « $A\cap B=\varnothing$ » : c'est la définition du cardinal.

## Corrigé
**Vrai.** Pour des parties finies, $\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)$. L'hypothèse donne donc $\operatorname{card}(A\cap B)=0$. Or le seul ensemble de cardinal nul est l'ensemble vide : $A\cap B=\varnothing$.

L'équivalent probabiliste est faux : $P(A\cup B)=P(A)+P(B)$ entraîne seulement $P(A\cap B)=0$, ce qui n'impose pas $A\cap B=\varnothing$ (sur $\Omega=\{1,2,3\}$ avec $P(\{1\})=P(\{2\})=\frac12$ et $P(\{3\})=0$, les événements $A=\{1,3\}$ et $B=\{2,3\}$ vérifient $P(A\cup B)=1=P(A)+P(B)$, et pourtant $A\cap B=\{3\}$).

## Erreurs fréquentes
- Répondre « faux » en pensant à la version probabiliste, où l'implication n'est plus vraie.
