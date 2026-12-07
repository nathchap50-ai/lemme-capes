---
id: algorithmes-arithmetiques
titre: "Algorithmes d'arithmétique en Python"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[boucles]]", "[[algorithme-euclide]]"]
ouvre_sur: []
voir_aussi: ["[[divisibilite-division-euclidienne]]", "[[nombres-premiers]]", "[[pgcd-ppcm]]", "[[theoreme-bezout]]"]
origine: lemme
relecture: a-relire
---

## Définition

Les algorithmes d'arithmétique du lycée (seconde, puis option mathématiques expertes) reposent sur les opérateurs entiers de Python : `a // b` et `a % b` donnent le quotient et le reste de la division euclidienne de `a` par `b` (pour `b > 0`, le reste est toujours dans $\llbracket 0, b-1 \rrbracket$, même si `a < 0` : `-7 % 3` vaut 2). Les trois algorithmes de base :

1. **Diviseurs** d'un entier $n \geq 1$ : tester tous les $d \in \llbracket 1, n \rrbracket$.
2. **Primalité** par divisions successives : un entier $n \geq 2$ est premier si et seulement s'il n'a aucun diviseur $d$ tel que $2 \leq d$ et $d^2 \leq n$. En effet, si $n = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq ab = n$.
3. **PGCD par l'algorithme d'Euclide** : pour $a, b$ entiers naturels avec $b \neq 0$, $\mathrm{pgcd}(a, b) = \mathrm{pgcd}(b, r)$ où $r$ est le reste de $a$ par $b$, et $\mathrm{pgcd}(a, 0) = a$ (voir [[algorithme-euclide]]).

## Exemples et contre-exemples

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

def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

`diviseurs(12)` renvoie `[1, 2, 3, 4, 6, 12]` ; `pgcd(84, 36)` passe par les couples $(84, 36)$, $(36, 12)$, $(12, 0)$ et renvoie 12.

**Correction de `pgcd`.** Pour $a, b$ entiers naturels non tous deux nuls : l'invariant est « le PGCD du couple courant est celui du couple de départ » ; le variant est $b$, entier naturel qui décroît strictement (le reste est strictement inférieur au diviseur). La boucle s'arrête donc, avec $b = 0$, et renvoie le bon résultat. Si $a < b$ au départ, le premier passage échange simplement les deux nombres.

**Un test de primalité faux.** Avec `while d * d < n` (inégalité stricte), la fonction déclare premiers 4, 9, 25 et, plus généralement, tous les carrés de nombres premiers, qui sont les seuls entiers composés mal classés : pour $n = 9$, le diviseur $d = 3$ n'est jamais testé.

## Erreurs classiques

- Borne stricte au lieu de large dans le test $d^2 \leq n$ (contre-exemple ci-dessus).
- Oublier les cas $n = 0$ et $n = 1$, qui ne sont pas premiers.
- Tester $d \leq \sqrt{n}$ avec `n ** 0.5` : le calcul en flottants peut arrondir sous la vraie racine pour de grands entiers ; `d * d <= n` reste exact.
- Confondre `/` (division décimale, résultat flottant) et `//` (quotient entier).

## À l'oral

Leçons 06 (multiples, diviseurs, nombres premiers), 07 (PGCD) et 41 (algorithmes). Prouver la terminaison et la correction de l'algorithme d'Euclide est un développement classique ; l'algorithme d'Euclide étendu, qui fournit les coefficients de [[theoreme-bezout]], le prolonge naturellement.
