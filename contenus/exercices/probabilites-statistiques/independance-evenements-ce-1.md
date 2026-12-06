---
id: independance-evenements-ce-1
type: contre-exemple
titre: "Indépendance deux à deux sans indépendance mutuelle"
notions: [independance-evenements]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [deux-a-deux-donc-mutuellement]
origine: lemme
relecture: a-relire
---

## Énoncé
Construis trois événements $A$, $B$, $C$ d'un espace probabilisé fini qui sont deux à deux indépendants, mais pas mutuellement indépendants. Vérifie toutes les égalités nécessaires.

## Indices
1. Lance deux fois une pièce équilibrée.
2. Prends $A$ = « pile au premier lancer », $B$ = « pile au second lancer ».
3. Pour $C$, choisis un événement entièrement déterminé par $A$ et $B$ ensemble, mais par aucun des deux seul.

## Étape clé
Choisir $C$ = « les deux lancers donnent le même résultat » : connaître $A$ seul ne renseigne pas sur $C$, mais connaître $A$ et $B$ détermine $C$.

## Corrigé
On prend $\Omega=\{PP,PF,FP,FF\}$ muni de l'équiprobabilité (deux lancers d'une pièce équilibrée), et
$$
A=\{PP,PF\},\qquad B=\{PP,FP\},\qquad C=\{PP,FF\}.
$$
Chacun a probabilité $\frac12$.

*Deux à deux.* $A\cap B=\{PP\}$, $A\cap C=\{PP\}$, $B\cap C=\{PP\}$, de probabilité $\frac14=\frac12\times\frac12$. Les trois couples sont indépendants.

*Pas mutuellement.* $A\cap B\cap C=\{PP\}$, de probabilité $\frac14$, alors que $P(A)P(B)P(C)=\frac18$.

Interprétation : sachant $A\cap B$, l'événement $C$ est certain ; $P_{A\cap B}(C)=1\neq P(C)$.

## Erreurs fréquentes
- Ne vérifier qu'une ou deux des trois égalités deux à deux.
- Croire qu'il suffit de vérifier $P(A\cap B\cap C)=P(A)P(B)P(C)$ pour avoir l'indépendance mutuelle.
