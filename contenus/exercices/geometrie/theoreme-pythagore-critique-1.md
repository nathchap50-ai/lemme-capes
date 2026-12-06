---
id: theoreme-pythagore-critique-1
type: critique
titre: "Un triangle déclaré non rectangle"
notions: [theoreme-pythagore]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [hypotenuse-mal-choisie]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un triangle $ABC$ vérifie $AB=7$, $AC=24$ et $BC=25$. Un élève étudie s'il est rectangle. Trouve la ligne fautive, puis conclus correctement.

## Raisonnement
1. On a $AB=7$, $AC=24$ et $BC=25$.
2. On calcule $AB^2+BC^2=49+625=674$ et $AC^2=576$.
3. Comme $AB^2+BC^2\neq AC^2$, d'après la contraposée du théorème de Pythagore, le triangle $ABC$ n'est pas rectangle.

## Indices
1. Quel angle l'égalité testée concerne-t-elle ?
2. Quel côté peut être l'hypoténuse ?

## Étape clé
Le calcul de la ligne 2 teste seulement l'angle en $B$ ; seul le plus grand côté, $[BC]$, peut être une hypoténuse.

## Corrigé
Les lignes 1 et 2 sont justes. **La ligne 3 est fausse** : de $AB^2+BC^2\neq AC^2$, la contraposée permet seulement de conclure que $ABC$ n'est pas rectangle **en $B$**.

Le plus grand côté est $[BC]$ : $AB^2+AC^2=49+576=625=BC^2$. D'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.

## Erreurs fréquentes
- Placer l'erreur en ligne 2 : les calculs sont exacts, c'est le choix du côté puis la conclusion qui posent problème.
- Conclure « rectangle » avec le théorème direct au lieu de la réciproque.
