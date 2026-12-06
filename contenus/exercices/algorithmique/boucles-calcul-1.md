---
id: boucles-calcul-1
type: calcul
titre: "Le premier dépassement de 100"
notions: [boucles]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [condition-arret-au-lieu-de-negation]
reponse: 'n = 14,\ s = 105'
origine: lemme
relecture: a-relire
---

## Énoncé
Que valent `n` et `s` à la fin de ce programme ? Que représente `n` ?

```python
n = 0
s = 0
while s <= 100:
    n = n + 1
    s = s + n
```

## Indices
1. Après $j$ passages, `s` vaut $1 + 2 + \dots + j$.
2. La boucle s'arrête dès que `s` dépasse strictement 100.

## Étape clé
Trouver le plus petit $n$ tel que $\frac{n(n+1)}{2} > 100$.

## Corrigé
Invariant : après chaque passage, `s` vaut $1 + 2 + \dots + n = \frac{n(n+1)}{2}$. La boucle s'arrête au premier $n$ tel que $\frac{n(n+1)}{2} > 100$. Or $\frac{13 \times 14}{2} = 91 \leq 100$ et $\frac{14 \times 15}{2} = 105 > 100$.

À la fin, `n` vaut 14 et `s` vaut 105 : `n` est le plus petit entier tel que $1 + 2 + \dots + n > 100$.

## Erreurs fréquentes
- Répondre 13, le dernier $n$ pour lequel la somme ne dépasse pas 100.
- Confondre la condition de continuation `s <= 100` avec la condition d'arrêt.
