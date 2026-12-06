---
id: probabilites-conditionnelles-vf-1
type: vrai-faux
titre: "Un conditionnement favorable dans les deux sens"
notions: [probabilites-conditionnelles]
geste: appliquer
difficulte: 2
duree: 8
profils: []
confusions: [conditionnement-inverse]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$ et $B$ deux événements de probabilités strictement positives. Vrai ou faux : si $P_B(A)>P(A)$, alors $P_A(B)>P(B)$.

## Indices
1. Traduis $P_B(A)>P(A)$ en une inégalité sur $P(A\cap B)$.
2. Cette inégalité est-elle symétrique en $A$ et $B$ ?

## Étape clé
Multiplier par $P(B)>0$ pour faire apparaître $P(A\cap B)>P(A)P(B)$, condition symétrique.

## Corrigé
**Vrai.** Comme $P(B)>0$,
$$
P_B(A)>P(A)\iff\frac{P(A\cap B)}{P(B)}>P(A)\iff P(A\cap B)>P(A)P(B).
$$
De même, comme $P(A)>0$, $P_A(B)>P(B)\iff P(A\cap B)>P(A)P(B)$. Les deux conditions sont équivalentes.

Interprétation : si savoir $B$ rend $A$ plus probable, alors savoir $A$ rend $B$ plus probable. Attention, cela ne dit rien des valeurs : $P_B(A)$ et $P_A(B)$ restent en général différentes.

## Erreurs fréquentes
- Répondre « faux » en confondant cette propriété avec l'égalité $P_B(A)=P_A(B)$, qui est fausse en général.
