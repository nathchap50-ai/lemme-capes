---
id: variables-affectation-qcm-1
notions: [variables-affectation]
geste: appliquer
difficulte: 1
duree: 3
confusions: [affectations-simultanees]
origine: lemme
relecture: a-relire
---

## Question
Que valent `a` et `b` après l'exécution de ces lignes ?

```python
a = 5
b = 3
a = a + b
b = a - b
a = a - b
```

## Choix
- [x] `a` vaut 3 et `b` vaut 5.
  > Après la ligne 3, `a` vaut 8 ; puis `b` vaut $8 - 3 = 5$ ; puis `a` vaut $8 - 5 = 3$. Le programme échange les valeurs sans variable auxiliaire.
- [ ] `a` vaut 5 et `b` vaut 3.
  > Chaque ligne utilise les valeurs **actuelles** : `a` a changé dès la ligne 3.
- [ ] `a` vaut 8 et `b` vaut 5.
  > C'est l'état après la ligne 4 ; la dernière ligne modifie encore `a`.
- [ ] `a` vaut 3 et `b` vaut 3.
  > La ligne 4 utilise la nouvelle valeur de `a`, $8$, et donne $b = 5$.
