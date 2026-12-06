---
id: algorithmes-arithmetiques-calcul-1
type: calcul
titre: "Compter les tests d'une recherche de diviseurs"
notions: [algorithmes-arithmetiques]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '9 \text{ diviseurs pour } 36 \ ;\ 8 \text{ tests pour } 97'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère les deux fonctions suivantes.

```python
def diviseurs(n):
    return [d for d in range(1, n + 1) if n % d == 0]

def est_premier(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d = d + 1
    return True
```

1. Que renvoie `diviseurs(36)` ? Combien de tests `n % d == 0` effectue cet appel ?
2. Combien de tests `n % d == 0` effectue l'appel `est_premier(97)`, et que renvoie-t-il ?

## Indices
1. `range(1, n + 1)` parcourt $1, \dots, n$.
2. Pour 97, cherche le plus grand $d$ tel que $d^2 \leq 97$.

## Étape clé
Dans `est_premier`, la boucle s'arrête au premier $d$ tel que $d^2 > n$ : pour $n = 97$, c'est $d = 10$.

## Corrigé
1. `diviseurs(36)` renvoie `[1, 2, 3, 4, 6, 9, 12, 18, 36]`, soit 9 diviseurs. La compréhension teste les 36 valeurs de $d$.
2. Pour $n = 97$, la boucle teste $d = 2, 3, \dots, 9$ (car $9^2 = 81 \leq 97$ et $10^2 = 100 > 97$), soit 8 tests. Aucun de ces entiers ne divise 97 : la fonction renvoie `True`, 97 est premier.

Avec la même méthode, `diviseurs(97)` effectuerait 97 tests : se limiter à $d^2 \leq n$ réduit le nombre de tests d'environ $n$ à environ $\sqrt{n}$.

## Erreurs fréquentes
- Oublier 1 et 36 dans la liste des diviseurs.
- Compter le test $d = 10$ : pour $d = 10$, c'est la condition de la boucle qui est fausse, aucun test de divisibilité n'est fait.
