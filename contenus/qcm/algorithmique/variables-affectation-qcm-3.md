---
id: variables-affectation-qcm-3
notions: [variables-affectation]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [egalite-flottants]
origine: lemme
relecture: a-relire
---

## Question
Un programme calcule un flottant `x` qui devrait valoir $0{,}3$. Quel test convient pour le vérifier ?

## Choix
- [x] `abs(x - 0.3) < 1e-9`
  > On accepte un petit écart, dû aux arrondis du calcul en flottants.
- [ ] `x == 0.3`
  > Le test peut échouer à cause des arrondis : `0.1 + 0.2 == 0.3` vaut `False`.
- [ ] `x = 0.3`
  > C'est une affectation, pas un test : dans un `if`, Python la refuse.
- [ ] `int(x) == 0.3`
  > `int(x)` est un entier (ici 0) : le test est toujours faux.
