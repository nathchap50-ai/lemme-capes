---
id: fonctions-python
titre: "Fonctions en Python"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[boucles]]"]
ouvre_sur: ["[[listes-python]]"]
voir_aussi: ["[[fonctions-generalites]]", "[[algorithmes-suites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **fonction** Python est un bloc d'instructions nommé, qui reçoit des **paramètres** et **renvoie** une valeur avec `return` :

```python
def f(x):
    return x ** 2 - 3 * x + 1
```

L'appel `f(2)` exécute le bloc avec `x` valant 2 et a pour valeur `-1`. Dès qu'une instruction `return` est exécutée, la fonction s'arrête. Une fonction sans `return` renvoie la valeur spéciale `None`.

Les variables créées dans la fonction (et ses paramètres) sont **locales** : elles n'existent que pendant l'appel et ne modifient pas les variables de même nom du programme principal.

Écrire des fonctions permet de découper un problème, de réutiliser un calcul et de tester chaque morceau séparément. Au lycée, les fonctions apparaissent dès la seconde ; les sujets demandent souvent de compléter ou d'écrire une fonction (par exemple une fonction qui renvoie une valeur approchée de $e$ à $10^{-m}$ près, écrit 1 bac+5 2026, question 23 g). Au collège, Scratch propose des « blocs personnalisés », qui jouent le rôle de procédures.

## Exemples et contre-exemples

**Une fonction qui en utilise une autre.**

```python
def taux_accroissement(f, a, h):
    return (f(a + h) - f(a)) / h
```

Avec la fonction `f` ci-dessus, `taux_accroissement(f, 1, 0.001)` vaut environ $-0{,}999$, proche de $f'(1) = -1$ (voir [[derivabilite]]).

**`print` n'est pas `return`.**

```python
def carre(x):
    print(x * x)
```

`carre(3)` affiche 9 mais renvoie `None` : l'expression `carre(3) + 1` provoque une erreur.

**Fonction Python et fonction mathématique.** Une fonction Python peut renvoyer des résultats différents pour le même paramètre (par exemple si elle utilise `random()`, voir [[simulation-aleatoire]]) : elle ne définit pas toujours une fonction au sens mathématique.

## Erreurs classiques

- Confondre afficher (`print`) et renvoyer (`return`).
- Placer `return` dans une boucle, ce qui arrête la fonction dès le premier passage.
- Utiliser dans la fonction une variable définie seulement dans le programme principal, au lieu de la passer en paramètre.
- Appeler la fonction sans parenthèses (`f` au lieu de `f(2)`).

## À l'oral

Leçon 41 : présenter un algorithme sous forme de fonction (paramètres, valeur renvoyée) clarifie ce qui est donné et ce qui est cherché, comme l'énoncé d'une propriété.
