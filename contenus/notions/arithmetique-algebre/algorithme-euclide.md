---
id: algorithme-euclide
titre: "Algorithme d'Euclide"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[pgcd-ppcm]]"]
ouvre_sur: ["[[theoreme-bezout]]", "[[algorithmes-arithmetiques]]"]
voir_aussi: ["[[division-euclidienne-polynomes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $a, b \in \mathbb{N}$ avec $b \geq 1$. On définit $r_0 = a$, $r_1 = b$ et, tant que $r_k \neq 0$, $r_{k+1}$ est le reste de la division euclidienne de $r_{k-1}$ par $r_k$.

- La suite $(r_k)_{k\geq 1}$ est une suite d'entiers naturels **strictement décroissante** tant qu'elle n'est pas nulle : l'algorithme s'arrête.
- Si $r_n$ est le dernier reste non nul, alors $\operatorname{pgcd}(a, b) = r_n$.

**Preuve.** Le lemme $\operatorname{pgcd}(r_{k-1}, r_k) = \operatorname{pgcd}(r_k, r_{k+1})$ (voir [[pgcd-ppcm]]) donne un invariant : $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(r_n, r_{n+1}) = \operatorname{pgcd}(r_n, 0) = r_n$.

En Python :

```python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

## Algorithme étendu

En remontant les divisions (ou en tenant à jour des coefficients $u_k, v_k$ tels que $r_k = a u_k + b v_k$), on obtient des entiers $u, v$ avec $au + bv = \operatorname{pgcd}(a, b)$ : c'est la preuve constructive du [[theoreme-bezout]].

## Exemples et contre-exemples

$\operatorname{pgcd}(252, 198)$ :
$$
252 = 198 \times 1 + 54, \quad 198 = 54 \times 3 + 36, \quad 54 = 36 \times 1 + 18, \quad 36 = 18 \times 2 + 0.
$$
Le PGCD vaut $18$. En remontant : $18 = 54 - 36 = 54 - (198 - 3 \times 54) = 4 \times 54 - 198 = 4 \times 252 - 5 \times 198$.

Le nombre d'étapes est petit : il est au plus de l'ordre de $\log b$ (théorème de Lamé, le pire cas étant celui de deux termes consécutifs de la suite de Fibonacci).

## Erreurs classiques

- Donner comme PGCD le dernier reste (qui est $0$) au lieu du dernier reste **non nul**.
- Justifier l'arrêt par « les restes diminuent » sans dire qu'il s'agit d'entiers naturels.
- Se tromper de sens dans la remontée et perdre un signe dans les coefficients de Bézout ; vérifier toujours le résultat ($4 \times 252 - 5 \times 198 = 1008 - 990 = 18$).

## À l'oral

Bac+5 : leçon 07 (PGCD) et leçon 41 (problèmes et algorithmes : terminaison par variant, correction par invariant). Le même algorithme fonctionne dans $\mathbb{K}[X]$ avec la [[division-euclidienne-polynomes]]. Au lycée, il est traité en terminale (option mathématiques expertes), souvent programmé en Python (voir [[algorithmes-arithmetiques]]).
