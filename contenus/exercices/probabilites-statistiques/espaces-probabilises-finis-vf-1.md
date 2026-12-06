---
id: espaces-probabilises-finis-vf-1
type: vrai-faux
titre: "Deux événements incompatibles très probables"
notions: [espaces-probabilises-finis]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [reunion-sans-intersection]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : il existe un espace probabilisé fini et deux événements $A$, $B$ incompatibles tels que $P(A)=0{,}6$ et $P(B)=0{,}7$.

## Indices
1. Que vaut $P(A\cup B)$ si $A$ et $B$ sont incompatibles ?
2. Une probabilité est majorée par $1$.

## Étape clé
L'additivité appliquée à deux événements incompatibles, confrontée à la majoration $P(A\cup B)\leq 1$.

## Corrigé
**Faux.** Si $A$ et $B$ étaient incompatibles, on aurait $P(A\cup B)=P(A)+P(B)=1{,}3>1$, ce qui est impossible. Plus généralement, deux événements incompatibles vérifient $P(A)+P(B)\leq 1$.

En revanche, sans incompatibilité, $P(A)=0{,}6$ et $P(B)=0{,}7$ sont possibles, et alors $P(A\cap B)=P(A)+P(B)-P(A\cup B)\geq 1{,}3-1=0{,}3$.

## Erreurs fréquentes
- Confondre « incompatibles » et « indépendants » : deux événements indépendants de probabilités $0{,}6$ et $0{,}7$ existent (deux lancers d'un dé biaisé, par exemple).
