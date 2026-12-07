---
id: algorithmes-arithmetiques-calcul-1
type: calcul
titre: "Diviseurs, primalité, puis décomposition en facteurs premiers"
notions: [algorithmes-arithmetiques]
utilise: [decomposition-facteurs-premiers]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: []
reponse: '9 \text{ diviseurs pour } 36 \ ;\ 8 \text{ tests pour } 97 \ ;\ [2, 2, 2, 3, 3, 5] \text{ pour } 360'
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
3. On modifie `est_premier` en une fonction `ppd(n)`, pour $n \geq 2$, qui renvoie le premier `d` de la boucle tel que `n % d == 0`, et `n` si la boucle se termine sans en trouver :
```python
def ppd(n):
    d = 2
    while d * d <= n:
        if n % d == 0:
            return d
        d = d + 1
    return n
```
Démontre que `ppd(n)` est un nombre premier. Écris une fonction `facteurs(n)` qui renvoie la liste des facteurs premiers de $n \geq 1$, répétés selon leur multiplicité et rangés dans l'ordre croissant, en utilisant `ppd` ; justifie qu'elle se termine et qu'elle est correcte, puis donne `facteurs(360)`.

## Indices
1. `range(1, n + 1)` parcourt $1, \dots, n$.
2. Pour 97, cherche le plus grand $d$ tel que $d^2 \leq 97$.
3. Pour la question 3, raisonne par l'absurde : si `ppd(n)` avait un diviseur $d'$ avec $2 \leq d' <$ `ppd(n)`, ce $d'$ diviserait $n$.

## Étape clé
Dans `est_premier`, la boucle s'arrête au premier $d$ tel que $d^2 > n$ : pour $n = 97$, c'est $d = 10$.

## Corrigé
1. `diviseurs(36)` renvoie `[1, 2, 3, 4, 6, 9, 12, 18, 36]`, soit 9 diviseurs. La compréhension teste les 36 valeurs de $d$.
2. Pour $n = 97$, la boucle teste $d = 2, 3, \dots, 9$ (car $9^2 = 81 \leq 97$ et $10^2 = 100 > 97$), soit 8 tests. Aucun de ces entiers ne divise 97 : la fonction renvoie `True`, 97 est premier.

Avec la même méthode, `diviseurs(97)` effectuerait 97 tests : se limiter à $d^2 \leq n$ réduit le nombre de tests d'environ $n$ à environ $\sqrt{n}$.

3. **`ppd(n)` est premier.** Si la fonction renvoie `d` dans la boucle, `d` divise $n$ et aucun entier $d'$ tel que $2 \leq d' < d$ ne divise $n$. Si `d` n'était pas premier, il aurait un diviseur $d'$ avec $2 \leq d' < d$, qui diviserait aussi $n$ : contradiction. Si la fonction renvoie `n`, c'est qu'aucun $d \geq 2$ tel que $d^2 \leq n$ ne divise $n$ : $n$ est premier (voir la fiche). Dans les deux cas, `ppd(n)` est le plus petit diviseur de $n$ supérieur ou égal à $2$.

```python
def facteurs(n):
    liste = []
    while n > 1:
        p = ppd(n)
        liste.append(p)
        n = n // p
    return liste
```
- **Terminaison** : à chaque passage, $p \geq 2$, donc l'entier $n$ est au moins divisé par $2$ ; il finit par valoir $1$.
- **Correction** : invariant « le produit des éléments de `liste`, multiplié par `n`, vaut l'entier de départ, et `liste` ne contient que des nombres premiers ». À la sortie, $n = 1$ : le produit de la liste est l'entier de départ.
- **Ordre croissant** : un diviseur de $\frac np$ divise $n$, donc le plus petit diviseur $\geq 2$ de $\frac np$ est au moins $p$.

`facteurs(360)` renvoie `[2, 2, 2, 3, 3, 5]` : $360 = 2^3 \times 3^2 \times 5$. Par unicité de la décomposition, c'est la seule liste croissante de nombres premiers de produit $360$.

## Erreurs fréquentes
- Oublier 1 et 36 dans la liste des diviseurs.
- Compter le test $d = 10$ : pour $d = 10$, c'est la condition de la boucle qui est fausse, aucun test de divisibilité n'est fait.
