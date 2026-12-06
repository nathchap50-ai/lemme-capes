---
id: fonctions-python-calcul-1
type: calcul
titre: "Une valeur approchée de e"
notions: [fonctions-python]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{65}{24} \approx 2{,}7083'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la fonction suivante.

```python
def approx_e(n):
    s = 0
    terme = 1
    for k in range(n + 1):
        s = s + terme
        terme = terme / (k + 1)
    return s
```

1. Que vaut `terme` au début du passage correspondant à $k$ ? En déduis ce que renvoie `approx_e(n)`.
2. Donne la valeur exacte, sous forme de fraction, de ce que renvoie `approx_e(4)`.

## Indices
1. Calcule `terme` au début des passages $k = 0$, $1$, $2$, $3$.
2. Au passage $k$, on divise `terme` par $k + 1$.
3. Réduis au dénominateur $24$.

## Étape clé
L'invariant : au début du passage $k$, `terme` vaut $\frac{1}{k!}$ et `s` vaut $\sum_{j=0}^{k-1} \frac{1}{j!}$.

## Corrigé
1. Au début du passage $k = 0$, `terme` vaut $1 = \frac{1}{0!}$. Si `terme` vaut $\frac{1}{k!}$ au début du passage $k$, il vaut $\frac{1}{k!\,(k+1)} = \frac{1}{(k+1)!}$ à la fin. Donc `s` reçoit successivement $\frac{1}{0!}, \frac{1}{1!}, \dots, \frac{1}{n!}$, et la fonction renvoie
$$
\sum_{k=0}^{n} \frac{1}{k!} .
$$
2. `approx_e(4)` renvoie $1 + 1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{24} = \frac{24 + 24 + 12 + 4 + 1}{24} = \frac{65}{24} \approx 2{,}7083$ (en flottant). On sait que cette somme tend vers $e \approx 2{,}7183$.

## Erreurs fréquentes
- Compter $n$ termes au lieu de $n + 1$ : `range(n + 1)` donne $k = 0, \dots, n$.
- Recalculer $k!$ à chaque passage avec une boucle imbriquée : la mise à jour de `terme` suffit.
