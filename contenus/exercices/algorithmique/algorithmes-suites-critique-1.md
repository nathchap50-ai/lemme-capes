---
id: algorithmes-suites-critique-1
type: critique
titre: "Un seuil jamais cherché"
notions: [algorithmes-suites]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [condition-arret-au-lieu-de-negation]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
La suite $(u_n)$ est définie par $u_0 = 2$ et $u_{n+1} = 0{,}5\,u_n + 3$ ; on admet que $u_n = 6 - 4 \times 0{,}5^n$. Un élève cherche le plus petit entier $n$ tel que $u_n > 5{,}9$ avec le programme suivant, qu'il justifie. Trouve la ligne fautive, corrige le programme et donne le résultat.

```python
def seuil():
    n = 0
    u = 2
    while u > 5.9:
        u = 0.5 * u + 3
        n = n + 1
    return n
```

## Raisonnement
1. La suite est croissante et tend vers 6, donc il existe un rang à partir duquel $u_n > 5{,}9$.
2. La boucle doit s'arrêter dès que $u > 5{,}9$.
3. On écrit donc `while u > 5.9:`.
4. La fonction renvoie le plus petit rang $n$ tel que $u_n > 5{,}9$.

## Indices
1. Que renvoie la fonction ? Le test `2 > 5.9` est-il vrai ?
2. Un `while` répète tant que sa condition est vraie.

## Étape clé
La condition d'un `while` est la négation de la condition d'arrêt.

## Corrigé
**La ligne 3 est fausse.** `while u > 5.9:` répète la boucle tant que $u > 5{,}9$, c'est-à-dire exactement quand on voudrait s'arrêter. Ici $u_0 = 2$, la condition est fausse dès le départ et la fonction renvoie 0.

Correction : `while u <= 5.9:`.

Résultat : $u_n > 5{,}9 \iff 4 \times 0{,}5^n < 0{,}1 \iff 2^n > 40$, donc $n = 6$. Vérification : $u_5 = 5{,}875$ et $u_6 = 5{,}9375$. La fonction corrigée renvoie 6.

## Erreurs fréquentes
- Accuser la ligne 1 : l'existence du seuil est justifiée et c'est indispensable.
- Corriger en `while u < 5.9:` : le résultat est le même ici, car aucun terme ne vaut exactement $5{,}9$, mais la négation exacte de $u > 5{,}9$ est $u \leq 5{,}9$.
