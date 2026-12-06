---
id: boucles-demo-1
type: demonstration
titre: "Terminaison et correction d'un calcul de factorielle"
notions: [boucles]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la fonction suivante, appelée avec un entier naturel `n`.

```python
def factorielle(n):
    p = 1
    k = 0
    while k < n:
        k = k + 1
        p = p * k
    return p
```

1. Démontre que la boucle s'arrête (terminaison).
2. Démontre que la fonction renvoie $n!$ (correction), à l'aide de l'invariant « $p = k!$ et $k \leq n$ ».

## Indices
1. Comment évolue $n - k$ à chaque passage ? Est-ce un entier positif tant qu'on est dans la boucle ?
2. Vérifie l'invariant avant la boucle, puis montre qu'un passage le conserve.
3. À la sortie, la condition `k < n` est fausse.

## Étape clé
Le variant $n - k$ et l'invariant $p = k!$ ; à la sortie, $k \geq n$ et $k \leq n$ donnent $k = n$.

## Corrigé
**Terminaison.** Tant qu'on entre dans la boucle, $k < n$, donc $n - k$ est un entier strictement positif. Chaque passage augmente $k$ de 1, donc fait décroître $n - k$ de 1. Une suite strictement décroissante d'entiers naturels ne peut pas être infinie : après au plus $n$ passages, la condition `k < n` devient fausse.

**Invariant.** Notons $I$ : « $p = k!$ et $k \leq n$ ».
- Avant la boucle, $p = 1 = 0!$ et $k = 0 \leq n$.
- Supposons $I$ vraie au début d'un passage. On entre dans la boucle, donc $k < n$. Après `k = k + 1`, on a $k \leq n$ ; après `p = p * k`, $p$ vaut $(k-1)! \times k = k!$ avec la nouvelle valeur de $k$. $I$ est conservée.

**Correction.** À la sortie, l'invariant donne $p = k!$ et $k \leq n$, et la condition de boucle est fausse : $k \geq n$. Donc $k = n$ et la fonction renvoie $n!$. Pour $n = 0$, la boucle n'est pas exécutée et la fonction renvoie $1 = 0!$.

## Erreurs fréquentes
- Oublier la partie « $k \leq n$ » de l'invariant : sans elle, on sait seulement $k \geq n$ à la sortie.
- Vérifier le programme sur quelques valeurs au lieu de le prouver.
