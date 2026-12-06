---
id: tableur-qcm-2
notions: [tableur]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [dollar-oublie]
origine: lemme
relecture: a-relire
---

## Question
Pour une table de multiplication, les cellules `B1` à `J1` contiennent les entiers 1 à 9, et les cellules `A2` à `A10` aussi. Quelle formule saisir en `B2` pour la recopier vers la droite et vers le bas et obtenir dans chaque cellule le produit de l'entier de sa ligne (colonne A) par l'entier de sa colonne (ligne 1) ?

## Choix
- [x] `=$A2*B$1`
  > `$A` bloque la colonne A, `$1` bloque la ligne 1 : en `D5`, on obtient `=$A5*D$1`.
- [ ] `=A2*B1`
  > Tout se décale : en `C2`, on obtiendrait `=B2*C1`, qui ne fait plus référence à la colonne A.
- [ ] `=$A$2*$B$1`
  > Toutes les cellules afficheraient $1 \times 1 = 1$.
- [ ] `=A$2*$B1`
  > Les blocages sont inversés : en `C3`, on obtiendrait `=B$2*$B2`.
