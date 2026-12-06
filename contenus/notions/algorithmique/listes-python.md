---
id: listes-python
titre: "Listes en Python"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonctions-python]]"]
ouvre_sur: []
voir_aussi: ["[[algorithmes-suites]]", "[[statistique-position]]", "[[simulation-aleatoire]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **liste** Python est une suite finie ordonnée de valeurs, notée entre crochets : `L = [3, 1, 4]`. Les éléments sont repérés par leur **indice**, qui commence à 0 : `L[0]` vaut 3 et `L[len(L) - 1]` (ou `L[-1]`) est le dernier élément ; `len(L)` est le nombre d'éléments.

Trois façons de construire une liste, citées par le programme de première spécialité :

- **en extension** : `L = [2, 3, 5, 7]` ;
- **par ajouts successifs** : partir de `L = []` et utiliser `L.append(x)` dans une boucle ;
- **en compréhension** : `L = [k ** 2 for k in range(10)]` (les carrés de 0 à 81), éventuellement filtrée : `[k for k in range(1, 31) if 30 % k == 0]` (les diviseurs de 30).

On parcourt une liste par ses éléments (`for x in L:`) ou par ses indices (`for i in range(len(L)):`). Une liste est **modifiable** : `L[1] = 10` remplace le deuxième élément.

## Exemples et contre-exemples

**Moyenne d'une série** (voir [[statistique-position]]) :

```python
def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)
```

La fonction suppose `L` non vide (sinon division par zéro).

**Termes d'une suite.** Pour $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, la liste des termes $u_0, \dots, u_n$ :

```python
def termes(n):
    L = [1]
    for k in range(n):
        L.append(2 * L[-1] + 1)
    return L
```

`termes(4)` renvoie `[1, 3, 7, 15, 31]` : $u_k$ est rangé à l'indice $k$, et la liste contient $n+1$ éléments.

**Alias.** Après `M = L`, les noms `M` et `L` désignent **la même** liste : modifier `M[0]` modifie `L[0]`. Pour une copie indépendante, on écrit `M = list(L)`.

## Erreurs classiques

- Accéder à `L[len(L)]` : l'indice maximal est `len(L) - 1`.
- Décaler les indices quand la suite commence à $u_1$ : $u_n$ est alors rangé à l'indice $n-1$.
- Confondre `L.append(x)` (ajoute un élément) et `L + [x]` (crée une nouvelle liste sans modifier `L`).
- Croire que `M = L` copie la liste.

## À l'oral

Leçon 41, et leçon 05 (statistique) pour le traitement de données ; leçons 28 et 29 pour représenter les premiers termes d'une suite.
