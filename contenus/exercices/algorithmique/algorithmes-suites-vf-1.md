---
id: algorithmes-suites-vf-1
type: vrai-faux
titre: "Fibonacci dès le premier rang"
notions: [algorithmes-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Avec $F_1 = F_2 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour $n \geq 1$, vrai ou faux : la fonction suivante renvoie $F_n$ pour **tout** entier $n \geq 1$, y compris $n = 1$ et $n = 2$.

```python
def fibonacci(n):
    a, b = 1, 1
    for k in range(n - 1):
        a, b = b, a + b
    return a
```

## Indices
1. Combien de passages pour $n = 1$ ? pour $n = 2$ ?
2. Cherche un invariant reliant `a`, `b` et le nombre de passages.

## Étape clé
L'invariant : après $k$ passages, `a` vaut $F_{k+1}$ et `b` vaut $F_{k+2}$.

## Corrigé
**Vrai.** Montrons par récurrence sur $k$ qu'après $k$ passages, `a` vaut $F_{k+1}$ et `b` vaut $F_{k+2}$. Pour $k = 0$ : $a = 1 = F_1$ et $b = 1 = F_2$. Si $a = F_{k+1}$ et $b = F_{k+2}$, le passage suivant donne $a = F_{k+2}$ et $b = F_{k+1} + F_{k+2} = F_{k+3}$.

La boucle fait $n - 1$ passages, donc la fonction renvoie $F_n$. Pour $n = 1$, `range(0)` est vide : la fonction renvoie $a = 1 = F_1$. Pour $n = 2$, un passage : $a = 1 = F_2$.

## Erreurs fréquentes
- Croire que `range(0)` provoque une erreur : la boucle ne s'exécute simplement pas.
- Se contenter de tester $n = 3, 4, 5$ sans traiter les petits cas.
