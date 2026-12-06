---
id: boucles
titre: "Boucles bornées et non bornées"
domaine: algorithmique
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[instructions-conditionnelles]]"]
ouvre_sur: ["[[fonctions-python]]", "[[scratch-college]]", "[[algorithmes-suites]]", "[[dichotomie]]", "[[algorithmes-arithmetiques]]", "[[simulation-aleatoire]]"]
voir_aussi: ["[[raisonnement-par-recurrence]]", "[[suites-generalites]]", "[[limite-suite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **boucle** répète un bloc d'instructions.

- **Boucle bornée** (`for`) : le nombre de répétitions est connu avant d'entrer dans la boucle. `for k in range(n):` exécute le bloc pour $k = 0, 1, \dots, n-1$, soit $n$ fois ; `range(a, b)` parcourt les entiers de $a$ à $b-1$. On peut aussi parcourir une liste : `for x in L:`.
- **Boucle non bornée** (`while`) : `while condition:` répète le bloc tant que la condition est vraie. Le nombre de passages n'est pas fixé à l'avance ; il faut s'assurer que la condition finit par devenir fausse.

Pour prouver qu'une boucle fait ce qu'on attend, le professeur dispose de deux outils :

- un **invariant** : une propriété vraie avant la boucle et conservée par chaque passage ; elle est donc vraie à la sortie (c'est un raisonnement par récurrence, voir [[raisonnement-par-recurrence]]) ;
- un **variant** : une quantité entière positive qui décroît strictement à chaque passage d'une boucle `while`, ce qui garantit l'arrêt.

Au collège, Scratch propose « répéter $n$ fois » et « répéter jusqu'à » ; au lycée, les deux boucles sont au programme dès la seconde.

## Exemples et contre-exemples

**Somme des $n$ premiers entiers.**

```python
def somme(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k
    return s
```

Invariant : après le passage correspondant à $k$, `s` vaut $1 + 2 + \dots + k$. À la sortie, `s` vaut $\frac{n(n+1)}{2}$.

**Seuil.** Le plus petit entier $n$ tel que $2^n > 1000$ :

```python
n = 0
while 2 ** n <= 1000:
    n = n + 1
```

À la sortie, `n` vaut 10 ($2^9 = 512$, $2^{10} = 1024$). La condition de la boucle est la **négation** de la condition d'arrêt cherchée.

**Boucle qui ne s'arrête pas.** `while x != 1:` avec `x = x - 0.1` à partir de `x = 2` ne s'arrête pas : à cause des arrondis, `x` ne prend jamais exactement la valeur 1. Un test d'arrêt avec `>` ou `<` est plus sûr.

## Erreurs classiques

- Décalage d'une unité : `range(n)` va de $0$ à $n-1$ ; `range(1, n)` s'arrête à $n-1$.
- Initialiser l'accumulateur dans la boucle (`s = 0` indenté sous le `for`), ce qui le remet à zéro à chaque passage.
- Écrire la condition d'arrêt au lieu de sa négation dans un `while`.
- Choisir `while` sans raison quand le nombre de passages est connu : le rapport du jury bac+5 2026 (p. 35) note que la différence entre `for` et `while` et leurs intérêts respectifs sont mal connus.

## À l'oral

Leçon 41 (problèmes et algorithmes), et pour les suites leçons 28 et 29 : l'invariant de boucle relie programme et récurrence, un argument apprécié du jury.
