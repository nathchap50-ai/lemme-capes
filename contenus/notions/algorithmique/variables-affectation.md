---
id: variables-affectation
titre: "Variables, types et affectation"
domaine: algorithmique
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[instructions-conditionnelles]]", "[[tableur]]"]
voir_aussi: ["[[boucles]]", "[[fonctions-python]]", "[[nombres-decimaux-approximations]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **variable** est un nom associé à un emplacement de la mémoire qui contient une valeur. L'**affectation** donne une valeur à une variable : en Python, `x = 3` ; en langage naturel ou en pseudo-code, on écrit $x \leftarrow 3$.

L'exécution de `x = expression` se fait en deux temps : **on évalue d'abord** l'expression de droite avec les valeurs actuelles des variables, **puis** on range le résultat dans `x` (l'ancienne valeur est perdue). Ainsi `x = x + 1` augmente `x` de 1 : ce n'est pas une équation.

Chaque valeur a un **type** :

- `int` (entier, de taille non bornée en Python), `float` (nombre à virgule flottante, valeur approchée), `str` (chaîne de caractères), `bool` (`True` ou `False`), `list` (voir [[listes-python]]).
- Opérations sur les entiers : `a // b` (quotient), `a % b` (reste), `a ** b` (puissance). La division `/` renvoie toujours un `float` : `7 / 2` vaut `3.5` et `4 / 2` vaut `2.0`.

Au collège, les variables apparaissent avec Scratch ([[scratch-college]]) ; au lycée, dès la seconde, on écrit des programmes courts en Python avec affectations, puis conditions et boucles.

## Exemples et contre-exemples

**Échange de deux valeurs.** Les deux lignes `a = b` puis `b = a` donnent à `a` et `b` la même valeur (celle de `b`). Il faut une variable auxiliaire :

```python
c = a
a = b
b = c
```

Python permet aussi l'affectation simultanée `a, b = b, a`, où le membre de droite est évalué en entier avant toute affectation.

**Nombres flottants.** Le test `0.1 + 0.2 == 0.3` renvoie `False`, car $0{,}1$ n'a pas d'écriture binaire finie et les flottants sont des valeurs approchées (voir [[nombres-decimaux-approximations]]). Pour comparer deux flottants, on teste plutôt `abs(x - y) < 1e-9`.

**Saisie.** `n = input("n ?")` range une chaîne : `n + 1` provoque une erreur. On écrit `n = int(input("n ?"))`.

## Erreurs classiques

- Lire `x = x + 1` comme une égalité mathématique (« impossible ») ; c'est l'obstacle principal au début du lycée.
- Confondre l'affectation `=` et le test d'égalité `==`.
- Inverser l'ordre de deux affectations dépendantes (échange de variables, mise à jour de deux suites liées).
- Oublier qu'un calcul en flottants est approché : un test d'égalité stricte entre flottants est presque toujours une mauvaise idée.

## À l'oral

Leçon 41 (problèmes dont la résolution fait intervenir un algorithme) : la notion de variable informatique se distingue de la variable d'une fonction et de l'inconnue d'une équation ; c'est un bon point de discussion avec le jury.
