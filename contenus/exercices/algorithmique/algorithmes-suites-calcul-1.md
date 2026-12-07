---
id: algorithmes-suites-calcul-1
type: calcul
titre: "Fibonacci : suivre la boucle, compter les appels récursifs"
notions: [algorithmes-suites]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [affectations-simultanees]
reponse: 'F_6 = 8\text{ ; }C(n)=2F_n-1\text{ ; }C(30)=1\,664\,079'
origine: lemme
relecture: a-relire
---

## Énoncé
La suite de Fibonacci est définie par $F_1 = F_2 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour $n \geq 1$. On considère :

```python
def fibonacci(n):
    a, b = 1, 1
    for k in range(n - 1):
        a, b = b, a + b
    return a
```

1. Donne les valeurs de `a` et `b` après chaque passage pour l'appel `fibonacci(6)`, puis la valeur renvoyée.
2. On considère maintenant la version récursive :
```python
def fib_rec(n):
    if n <= 2:
        return 1
    return fib_rec(n - 1) + fib_rec(n - 2)
```
On note $C(n)$ le nombre total d'appels à `fib_rec` (appel initial compris) lors de l'évaluation de `fib_rec(n)`. Démontre que $C(n) = 2F_n - 1$ pour tout $n \geq 1$, puis donne $C(30)$, sachant que $F_{30} = 832\,040$.

## Indices
1. Combien de passages fait `range(5)` ?
2. Le membre de droite `b, a + b` est calculé avec les anciennes valeurs.
3. Pour la question 2, écris la relation entre $C(n)$, $C(n-1)$ et $C(n-2)$, puis étudie $C(n) + 1$.

## Étape clé
Après $k$ passages, `a` et `b` valent $F_{k+1}$ et $F_{k+2}$.

## Corrigé

**1.**

| Passages effectués | `a` | `b` |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 3 | 5 |
| 4 | 5 | 8 |
| 5 | 8 | 13 |

La fonction renvoie `a`, qui vaut $8 = F_6$.

**2.** Pour $n \leq 2$, il n'y a que l'appel initial : $C(1) = C(2) = 1$. Pour $n \geq 3$, l'appel initial déclenche l'évaluation complète de `fib_rec(n - 1)` puis de `fib_rec(n - 2)`, donc
$$
C(n) = 1 + C(n-1) + C(n-2).
$$
La suite $D(n) = C(n) + 1$ vérifie alors $D(n) = D(n-1) + D(n-2)$ pour $n \geq 3$, avec $D(1) = D(2) = 2 = 2F_1 = 2F_2$. Par récurrence double, $D(n) = 2F_n$ pour tout $n \geq 1$, d'où $C(n) = 2F_n - 1$.

Pour $n = 30$ : $C(30) = 2 \times 832\,040 - 1 = 1\,664\,079$ appels, contre $29$ passages de boucle pour la version itérative. Comme $F_n$ croît comme $\varphi^n$ avec $\varphi = \frac{1 + \sqrt5}{2}$, le coût de la version récursive est exponentiel : elle recalcule sans cesse les mêmes termes.

## Erreurs fréquentes
- Écrire `a = b` puis `b = a + b` sur deux lignes : `b` serait calculé avec la nouvelle valeur de `a`.
- Faire 6 passages au lieu de 5 : on obtiendrait $F_7 = 13$.
