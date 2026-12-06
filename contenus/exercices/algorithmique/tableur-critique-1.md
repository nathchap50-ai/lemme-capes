---
id: tableur-critique-1
type: critique
titre: "Une raison qui glisse à la recopie"
notions: [tableur]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [dollar-oublie]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut afficher les termes de la suite géométrique de premier terme 5 et de raison $q$, la raison étant saisie en `E1`. Il explique sa feuille de calcul. Trouve la ligne fautive.

## Raisonnement
1. On tape la raison, par exemple 2, en `E1`, et le premier terme 5 en `B2`.
2. En `B3`, on écrit `=B2*E1`.
3. En recopiant vers le bas, `B4` contient `=B3*E1`, `B5` contient `=B4*E1`, et ainsi de suite.
4. La colonne B affiche donc 5, 10, 20, 40, …

## Indices
1. Comment se transforme une référence relative quand on recopie d'une ligne vers le bas ?
2. Que contient la cellule `E2` ?

## Étape clé
Sans `$`, la référence `E1` devient `E2`, puis `E3`, à la recopie.

## Corrigé
**La ligne 3 est fausse.** Les deux références de `=B2*E1` sont relatives : à la recopie vers le bas, **toutes deux** descendent d'une ligne. `B4` contient `=B3*E2`, `B5` contient `=B4*E3`, etc. Comme `E2` est vide (le tableur la compte pour 0), la colonne affiche 5, 10, 0, 0, …

Correction : écrire en `B3` la formule `=B2*$E$1` (ou `=B2*E$1`, qui bloque la ligne), puis recopier.

## Erreurs fréquentes
- Accuser la ligne 2 : la formule est juste pour la cellule `B3` elle-même.
- Corriger en tapant les valeurs à la main : la feuille ne se mettrait plus à jour si l'on change la raison.
