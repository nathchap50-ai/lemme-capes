---
id: simulation-aleatoire-vf-1
type: vrai-faux
titre: "Une loi binomiale avec un seul tirage"
notions: [simulation-aleatoire]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [tirage-unique-pour-somme]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour $n \geq 2$ et $0 < p < 1$, la fonction suivante simule une variable aléatoire de loi binomiale $\mathcal{B}(n, p)$.

```python
from random import random

def binomiale(n, p):
    succes = 0
    x = random()
    for k in range(n):
        if x < p:
            succes = succes + 1
    return succes
```

## Indices
1. Combien de fois `random()` est-il appelé ?
2. Quelles valeurs la fonction peut-elle renvoyer ?

## Étape clé
Le tirage `x` est fait une seule fois, avant la boucle : les $n$ « épreuves » ne sont pas indépendantes.

## Corrigé
**Faux.** `x` est tiré une seule fois. Si $x < p$, les $n$ tests sont vrais et la fonction renvoie $n$ ; sinon elle renvoie $0$. Elle ne prend donc que les valeurs $0$ et $n$, avec les probabilités $1 - p$ et $p$, alors qu'une variable de loi $\mathcal{B}(n, p)$ prend la valeur 1 avec la probabilité $np(1-p)^{n-1} > 0$.

Correction : tirer un nouveau nombre à chaque passage, en écrivant `if random() < p:` dans la boucle.

## Erreurs fréquentes
- Ne regarder que l'espérance : ici elle vaut bien $np$, mais la loi est fausse.
- Croire que `x` est retiré à chaque passage parce qu'il est utilisé dans la boucle.
