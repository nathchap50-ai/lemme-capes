---
id: algorithmes-suites
titre: "Algorithmes sur les suites : termes, sommes, seuils"
domaine: algorithmique
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[boucles]]", "[[suites-generalites]]"]
ouvre_sur: []
voir_aussi: ["[[suites-recurrentes]]", "[[suites-arithmetico-geometriques]]", "[[listes-python]]", "[[tableur]]"]
origine: lemme
relecture: a-relire
---

## Définition

Trois algorithmes reviennent dans tous les chapitres sur les suites, pour une suite définie par $u_0$ et $u_{n+1} = f(u_n)$ :

1. **Calcul du terme $u_n$** : une boucle bornée de $n$ passages, chacun remplaçant $u$ par $f(u)$.
2. **Calcul d'une somme** $S_n = u_0 + u_1 + \dots + u_n$ : on ajoute chaque terme à un accumulateur.
3. **Recherche d'un seuil** : le plus petit $n$ tel que $u_n$ dépasse (ou passe sous) une valeur donnée ; c'est une boucle non bornée, qui ne s'arrête que si ce seuil existe.

Les programmes de première et de terminale (spécialité) demandent d'écrire et d'interpréter ces trois algorithmes, souvent en complément d'une étude mathématique de la suite.

## Exemples et contre-exemples

Pour $u_0 = 2$ et $u_{n+1} = 0{,}5\,u_n + 3$ (suite arithmético-géométrique de limite 6, voir [[suites-arithmetico-geometriques]]) :

```python
def terme(n):
    u = 2
    for k in range(n):
        u = 0.5 * u + 3
    return u

def somme(n):
    u = 2
    s = u
    for k in range(n):
        u = 0.5 * u + 3
        s = s + u
    return s
```

`terme(3)` vaut 5,5 ; `somme(1)` vaut $u_0 + u_1 = 2 + 4 = 6$. Dans `somme`, l'initialisation `s = u` compte déjà $u_0$ : la boucle ajoute $u_1, \dots, u_n$.

**Seuil.** Un capital placé à 5 % par an double-t-il, et quand ?

```python
def seuil():
    n = 0
    c = 1
    while c < 2:
        c = c * 1.05
        n = n + 1
    return n
```

La fonction renvoie 15 : $1{,}05^{14} \approx 1{,}980$ et $1{,}05^{15} \approx 2{,}079$. L'arrêt est garanti parce que $1{,}05^n \to +\infty$ (inégalité de Bernoulli, voir [[limite-suite]]) ; sans argument de ce type, une boucle de seuil peut ne jamais s'arrêter (essayer `while c < 2` avec `c = c * 0.95`).

**Récurrence d'ordre 2.** Pour la suite de Fibonacci ($F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$ pour $n \geq 1$), l'affectation simultanée évite une variable auxiliaire :

```python
def fibonacci(n):
    a, b = 1, 1
    for k in range(n - 1):
        a, b = b, a + b
    return a
```

`fibonacci(50)` renvoie $12\,586\,269\,025$, calculé exactement puisque les entiers Python ne sont pas bornés.

**Version récursive.** La définition se traduit mot pour mot :
```python
def fib_rec(n):
    if n <= 2:
        return 1
    return fib_rec(n - 1) + fib_rec(n - 2)
```
Elle est correcte (récurrence forte sur $n$) mais recalcule sans cesse les mêmes termes : le calcul de $F_n$ demande $2F_n - 1$ appels, un nombre qui croît exponentiellement avec $n$, contre $n - 1$ passages pour la version itérative.

## Erreurs classiques

- Un passage de trop ou de moins dans la boucle : compter à la main les premiers cas ($n = 0$, $n = 1$) avant de conclure. Le rapport du jury 2025 relève ce défaut sur l'algorithme de Héron (p. 31).
- Renvoyer le terme au lieu du rang dans un algorithme de seuil, ou écrire la condition d'arrêt au lieu de sa négation.
- Mettre à jour $u$ après l'avoir ajouté à la somme, ce qui décale tous les termes.
- Écrire une relation de récurrence sans préciser pour quels indices elle vaut (« pour tout $n > 0$, $u_n = u_{n-1} + u_{n-2}$ » n'a pas de sens pour $n = 1$, rapport bac+5 2026, p. 35).

## À l'oral

Leçons 28 (suites, limites), 29 (suites $u_{n+1} = f(u_n)$), 40 (modèles d'évolution) et 41 (algorithmes). Le [[tableur]] offre une alternative pour les mêmes calculs.
