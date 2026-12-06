---
id: listes-python-qcm-3
notions: [listes-python]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [alias-liste]
origine: lemme
relecture: a-relire
---

## Question
Que vaut `L` à la fin de ce programme ?

```python
L = [1, 2, 3]
M = L
M[0] = 10
N = list(L)
N[1] = 20
```

## Choix
- [x] `[10, 2, 3]`
  > `M` désigne la même liste que `L` : `M[0] = 10` modifie `L`. En revanche `N` est une copie : `N[1] = 20` ne touche pas `L`.
- [ ] `[1, 2, 3]`
  > `M = L` ne copie pas la liste : les deux noms désignent le même objet.
- [ ] `[10, 20, 3]`
  > `N = list(L)` crée une nouvelle liste : la modifier ne modifie pas `L`.
- [ ] `[1, 20, 3]`
  > Les deux raisons ci-dessus sont inversées : c'est `M`, et non `N`, qui partage `L`.
