---
id: boucles-critique-1
type: critique
titre: "Une somme qui repart de zéro"
notions: [boucles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [accumulateur-dans-boucle, indentation-bloc]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut calculer $1^2 + 2^2 + \dots + n^2$ et explique son programme. Trouve la ligne fautive de son explication, puis corrige le programme.

```python
def somme_carres(n):
    for k in range(1, n + 1):
        s = 0
        s = s + k ** 2
    return s
```

## Raisonnement
1. Le bloc de la boucle est exécuté pour $k = 1, 2, \dots, n$.
2. À chaque passage, on ajoute $k^2$ à la somme déjà calculée.
3. À la sortie de la boucle, `s` vaut donc $1^2 + 2^2 + \dots + n^2$.

## Indices
1. Calcule `somme_carres(3)` à la main.
2. Que fait la ligne `s = 0` à chaque passage ?

## Étape clé
L'initialisation `s = 0` est dans le bloc de la boucle : elle est exécutée à chaque passage.

## Corrigé
**La ligne 2 est fausse.** À chaque passage, `s` est d'abord remis à 0, puis reçoit $k^2$ : la somme déjà calculée est perdue. La fonction renvoie $n^2$ ; par exemple `somme_carres(3)` vaut 9 au lieu de 14.

Correction : initialiser l'accumulateur avant la boucle.

```python
def somme_carres(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k ** 2
    return s
```

Contrôle : `somme_carres(3)` vaut $1 + 4 + 9 = 14 = \frac{3 \times 4 \times 7}{6}$.

## Erreurs fréquentes
- Accuser la ligne 1 : `range(1, n + 1)` parcourt bien $1, \dots, n$.
- Ne pas remarquer que, pour $n = 0$, la version fautive provoque une erreur (`s` n'est jamais définie).
