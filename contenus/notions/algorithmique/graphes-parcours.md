---
id: graphes-parcours
titre: "Graphes : vocabulaire, chemins et connexité"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[graphes-et-matrices]]"]
ouvre_sur: []
voir_aussi: ["[[chaines-de-markov]]", "[[listes-python]]", "[[boucles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **graphe** (non orienté, simple, fini) $G = (S, A)$ est formé d'un ensemble fini $S$ de **sommets** et d'un ensemble $A$ d'**arêtes**, chaque arête étant une paire $\{x, y\}$ de sommets distincts. Vocabulaire du programme de l'option mathématiques expertes :

- l'**ordre** est le nombre de sommets ; deux sommets reliés par une arête sont **adjacents** ; le **degré** d'un sommet est le nombre d'arêtes qui en partent ;
- une **chaîne** de longueur $k$ est une suite de sommets $x_0, x_1, \dots, x_k$ telle que deux sommets consécutifs soient adjacents ; elle est **fermée** si $x_k = x_0$, et c'est un **cycle** si de plus ses arêtes sont distinctes ;
- le graphe est **connexe** si deux sommets quelconques sont reliés par une chaîne ; il est **complet** si deux sommets distincts quelconques sont adjacents.

Dans un graphe **orienté**, les arêtes deviennent des arcs $(x, y)$ et l'on parle de **chemins**. Les chaînes se comptent avec les puissances de la matrice d'adjacence ([[graphes-et-matrices]]).

## Énoncé

1. **Lemme des poignées de main.** La somme des degrés des sommets vaut $2\,|A|$ (chaque arête est comptée deux fois). En conséquence, le nombre de sommets de degré impair est pair.
2. **Théorème d'Euler.** Un graphe connexe possède une chaîne passant une et une seule fois par chaque arête si et seulement si le nombre de ses sommets de degré impair vaut 0 ou 2 (et une telle chaîne fermée si et seulement s'il vaut 0). Il appartient à la culture du professeur (problème des ponts de Königsberg, 1736) plus qu'aux attendus de l'option.

## Exemples et contre-exemples

**Tester la connexité par un parcours en largeur.** Les sommets sont numérotés de 0 à $n - 1$ et `voisins[s]` est la liste des voisins de `s`. On marque les sommets atteints à partir du sommet 0 :

```python
def connexe(voisins):
    n = len(voisins)
    vus = [False] * n
    vus[0] = True
    a_traiter = [0]
    while len(a_traiter) > 0:
        s = a_traiter.pop(0)
        for t in voisins[s]:
            if not vus[t]:
                vus[t] = True
                a_traiter.append(t)
    return False not in vus
```

Chaque sommet entre au plus une fois dans `a_traiter`, donc la boucle s'arrête ; un sommet est marqué si et seulement s'il est relié au sommet 0 par une chaîne. Pour le graphe de liste d'adjacence `[ [1], [0, 2], [1], [] ]`, la fonction renvoie `False` : le sommet 3 est isolé.

**Königsberg.** Les quatre quartiers ont pour degrés 5, 3, 3 et 3 (multigraphe à sept ponts) : quatre sommets de degré impair, donc pas de promenade empruntant chaque pont une seule fois.

## Erreurs classiques

- Confondre chaîne (sommets éventuellement répétés) et cycle, ou longueur d'une chaîne (nombre d'arêtes) et nombre de sommets visités.
- Confondre ordre (nombre de sommets) et nombre d'arêtes.
- Appliquer le théorème d'Euler à un graphe non connexe.
- Décaler les indices entre la numérotation des sommets (de 1 à $n$ en mathématiques, de 0 à $n-1$ en Python) et les coefficients de la matrice d'adjacence.

## À l'oral

Leçons 26 (modélisation par des graphes, des matrices) et 41 (algorithmes) ; à l'oral 1 bac+3, les graphes relèvent du programme de l'option mathématiques expertes. Les marches aléatoires sur un graphe mènent aux [[chaines-de-markov]].
