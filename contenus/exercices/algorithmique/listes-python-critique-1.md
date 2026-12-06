---
id: listes-python-critique-1
type: critique
titre: "Un maximum qui sort de la liste"
notions: [listes-python]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [dernier-indice, range-decalage]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève écrit une fonction qui renvoie le plus grand élément d'une liste non vide, et justifie qu'elle est correcte. Trouve la ligne fautive et corrige la fonction.

```python
def maximum(L):
    m = L[0]
    for i in range(1, len(L) + 1):
        if L[i] > m:
            m = L[i]
    return m
```

## Raisonnement
1. On initialise `m` avec le premier élément de la liste.
2. La boucle parcourt les indices de tous les autres éléments, de 1 au dernier indice.
3. À chaque passage, `m` est remplacé par `L[i]` si `L[i]` est plus grand.
4. À la sortie, `m` est donc le plus grand élément de `L`.

## Indices
1. Quel est le dernier indice de `L` ?
2. Quelle est la dernière valeur prise par `i` avec `range(1, len(L) + 1)` ?

## Étape clé
`range(1, len(L) + 1)` va jusqu'à `len(L)`, indice qui n'existe pas.

## Corrigé
**La ligne 2 est fausse.** Le dernier indice de `L` est `len(L) - 1`, alors que la boucle va jusqu'à `i = len(L)`. Au dernier passage, `L[len(L)]` provoque une erreur.

Correction : `for i in range(1, len(L)):`. On peut aussi parcourir directement les éléments :

```python
def maximum(L):
    m = L[0]
    for x in L:
        if x > m:
            m = x
    return m
```

## Erreurs fréquentes
- Accuser la ligne 1 : `L[0]` existe puisque la liste est non vide.
- Corriger en commençant à 0 sans changer la borne de droite : l'erreur demeure.
