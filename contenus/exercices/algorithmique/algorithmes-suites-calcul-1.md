---
id: algorithmes-suites-calcul-1
type: calcul
titre: "Suivre la fonction fibonacci"
notions: [algorithmes-suites]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [affectations-simultanees]
reponse: 'F_6 = 8'
origine: lemme
relecture: a-relire
---

## Énoncé
La suite de Fibonacci est définie par $F_1 = F_2 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour $n \geq 1$. On considère :

```python
def fibonacci(n):
    a, b = 1, 1
    for k in range(n - 1):
        a, b = b, a + b
    return a
```

Donne les valeurs de `a` et `b` après chaque passage pour l'appel `fibonacci(6)`, puis la valeur renvoyée.

## Indices
1. Combien de passages fait `range(5)` ?
2. Le membre de droite `b, a + b` est calculé avec les anciennes valeurs.

## Étape clé
Après $k$ passages, `a` et `b` valent $F_{k+1}$ et $F_{k+2}$.

## Corrigé

| Passages effectués | `a` | `b` |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 3 | 5 |
| 4 | 5 | 8 |
| 5 | 8 | 13 |

La fonction renvoie `a`, qui vaut $8 = F_6$.

## Erreurs fréquentes
- Écrire `a = b` puis `b = a + b` sur deux lignes : `b` serait calculé avec la nouvelle valeur de `a`.
- Faire 6 passages au lieu de 5 : on obtiendrait $F_7 = 13$.
