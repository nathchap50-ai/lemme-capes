---
id: tableur-qcm-1
notions: [tableur]
geste: appliquer
difficulte: 1
duree: 2
confusions: [dollar-oublie]
origine: lemme
relecture: a-relire
---

## Question
La cellule `B3` contient `=B2*$E$1`. On la recopie vers le bas. Que contient `B4` ?

## Choix
- [x] `=B3*$E$1`
  > La référence relative `B2` descend d'une ligne ; la référence absolue `$E$1` ne bouge pas.
- [ ] `=B3*$E$2`
  > Le `$` devant le 1 bloque la ligne : `$E$1` ne change pas.
- [ ] `=B2*$E$1`
  > Les références relatives sont décalées par la recopie.
- [ ] `=B3*E2`
  > C'est ce qu'on obtiendrait en recopiant `=B2*E1`, sans `$`.
