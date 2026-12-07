---
id: variables-affectation-calcul-1
type: calcul
titre: "Suivre l'état des variables, puis les exprimer"
notions: [variables-affectation]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [affectations-simultanees]
reponse: 'x = 28,\ y = 35\text{ ; }x,\ y = (x+y)(y-1),\ (x+y)y'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Que valent `x` et `y` à la fin de ce programme ? Présente ta réponse sous forme d'un tableau donnant les valeurs après chaque ligne.

```python
x = 2
y = 5
x = x + y
y = x * y
x = y - x
```

2. On supprime les deux premières lignes : `x` et `y` ont des valeurs initiales $a$ et $b$ quelconques. Exprime leurs valeurs finales en fonction de $a$ et $b$, puis écris une **seule** affectation simultanée `x, y = …, …` qui produit le même effet que les trois dernières lignes.

## Indices
1. Chaque ligne utilise les valeurs **actuelles** des variables.
2. Fais une colonne par variable et une ligne par instruction.
3. Pour la question 2, refais le tableau avec $a$ et $b$ à la place de 2 et 5.

## Étape clé
À la ligne 4, `x` vaut déjà 7 et non plus 2. Dans l'affectation simultanée, le membre de droite doit être écrit avec les valeurs **initiales**.

## Corrigé
**1.**

| Après la ligne | `x` | `y` |
|---|---|---|
| 1 | 2 | — |
| 2 | 2 | 5 |
| 3 | 7 | 5 |
| 4 | 7 | 35 |
| 5 | 28 | 35 |

À la fin, `x` vaut 28 et `y` vaut 35.

**2.** Le même tableau, avec des valeurs littérales :

| Après la ligne | `x` | `y` |
|---|---|---|
| départ | $a$ | $b$ |
| 3 | $a + b$ | $b$ |
| 4 | $a + b$ | $(a + b)b$ |
| 5 | $(a + b)b - (a + b) = (a + b)(b - 1)$ | $(a + b)b$ |

Une affectation simultanée évalue tout le membre de droite avec les valeurs initiales, donc
```python
x, y = (x + y) * (y - 1), (x + y) * y
```
produit le même effet. Contrôle avec $a = 2$, $b = 5$ : $7 \times 4 = 28$ et $7 \times 5 = 35$. En revanche, `x, y = x + y, x * y` suivi de `x = y - x` ne convient pas : dans l'affectation simultanée, `x * y` est calculé avec l'ancienne valeur de `x`, et l'on obtiendrait $y = ab$.

## Erreurs fréquentes
- Calculer `y = x * y` avec l'ancienne valeur de `x` : on trouverait 10.
- Lire les lignes comme un système d'équations à résoudre.
