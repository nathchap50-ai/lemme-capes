---
id: simulation-aleatoire
titre: "Simulation d'expériences aléatoires"
domaine: algorithmique
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[boucles]]", "[[experience-aleatoire]]"]
ouvre_sur: []
voir_aussi: ["[[loi-grands-nombres]]", "[[echantillonnage]]", "[[loi-binomiale]]", "[[listes-python]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Simuler** une expérience aléatoire, c'est produire par un programme des résultats qui suivent (approximativement) la même loi que l'expérience. En Python, après `from random import random, randint` :

- `random()` renvoie un flottant pris au hasard dans $[0, 1[$, selon la loi uniforme ;
- `randint(a, b)` renvoie un entier pris au hasard dans $\llbracket a, b \rrbracket$, **bornes comprises**, chaque valeur ayant la probabilité $\frac{1}{b - a + 1}$.

Une épreuve de Bernoulli de paramètre $p \in [0,1]$ se simule par le test `random() < p`, vrai avec probabilité $p$. En répétant $n$ fois une expérience, on calcule la **fréquence** d'un événement ; la loi des grands nombres ([[loi-grands-nombres]]) justifie que cette fréquence s'approche de la probabilité quand $n$ grandit, mais une fréquence observée n'est jamais égale à la probabilité par principe.

Au collège, Scratch fournit « nombre aléatoire entre 1 et 6 » et le tableur la fonction `ALEA()` ; en seconde, on simule des échantillons pour observer la fluctuation d'une fréquence ([[echantillonnage]]) ; en première et terminale, on simule des variables aléatoires (loi binomiale, sommes, moyennes).

## Exemples et contre-exemples

**Somme de deux dés.**

```python
from random import randint

def frequence_sept(n):
    compteur = 0
    for k in range(n):
        if randint(1, 6) + randint(1, 6) == 7:
            compteur = compteur + 1
    return compteur / n
```

Pour $n$ grand, la fréquence obtenue est proche de $\frac{6}{36} = \frac16$ (six couples sur 36 donnent 7).

**Mauvaise modélisation.** Remplacer la somme de deux dés par `randint(2, 12)` simule une loi **uniforme** sur $\llbracket 2, 12 \rrbracket$ : la probabilité d'obtenir 7 serait $\frac{1}{11}$, ce qui est faux. Simuler demande d'abord de modéliser.

**Variable binomiale.** Le nombre de succès en $n$ épreuves indépendantes de paramètre $p$ (voir [[loi-binomiale]]) :

```python
from random import random

def binomiale(n, p):
    succes = 0
    for k in range(n):
        if random() < p:
            succes = succes + 1
    return succes
```

## Erreurs classiques

- Oublier que `randint(1, 6)` inclut 6, alors que `range(1, 6)` s'arrête à 5.
- Confondre fréquence observée et probabilité, ou conclure à partir d'une seule simulation.
- Simuler une somme ou un produit de résultats par un seul tirage uniforme (exemple ci-dessus).
- Réutiliser le même tirage là où l'énoncé demande deux tirages indépendants (stocker `randint(1, 6)` dans une variable puis l'ajouter à elle-même).

## À l'oral

Leçons 02 (expérience aléatoire, probabilité), 03 (variables aléatoires discrètes), 05 (statistique) et 41 (algorithmes). Une simulation illustre bien une conjecture, que l'on démontre ensuite : c'est le rôle à lui donner dans un plan.
