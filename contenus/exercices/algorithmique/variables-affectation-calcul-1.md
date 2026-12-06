---
id: variables-affectation-calcul-1
type: calcul
titre: "Suivre l'état des variables"
notions: [variables-affectation]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [affectations-simultanees]
reponse: 'x = 28,\ y = 35'
origine: lemme
relecture: a-relire
---

## Énoncé
Que valent `x` et `y` à la fin de ce programme ? Présente ta réponse sous forme d'un tableau donnant les valeurs après chaque ligne.

```python
x = 2
y = 5
x = x + y
y = x * y
x = y - x
```

## Indices
1. Chaque ligne utilise les valeurs **actuelles** des variables.
2. Fais une colonne par variable et une ligne par instruction.

## Étape clé
À la ligne 4, `x` vaut déjà 7 et non plus 2.

## Corrigé

| Après la ligne | `x` | `y` |
|---|---|---|
| 1 | 2 | — |
| 2 | 2 | 5 |
| 3 | 7 | 5 |
| 4 | 7 | 35 |
| 5 | 28 | 35 |

À la fin, `x` vaut 28 et `y` vaut 35.

## Erreurs fréquentes
- Calculer `y = x * y` avec l'ancienne valeur de `x` : on trouverait 10.
- Lire les lignes comme un système d'équations à résoudre.
