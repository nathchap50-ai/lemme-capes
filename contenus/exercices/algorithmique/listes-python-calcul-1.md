---
id: listes-python-calcul-1
type: calcul
titre: "Les termes d'une suite dans une liste"
notions: [listes-python]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [dernier-indice]
reponse: 'u_n = 2^{n+1} - 1'
origine: lemme
relecture: a-relire
---

## Énoncé
La suite $(u_n)$ est définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. On considère :

```python
def termes(n):
    L = [1]
    for k in range(n):
        L.append(2 * L[-1] + 1)
    return L
```

1. Que renvoie `termes(4)` ? Combien d'éléments contient `termes(n)`, et à quel indice est rangé $u_k$ ?
2. Conjecture une expression de $u_n$ en fonction de $n$, puis démontre-la.

## Indices
1. `L[-1]` est le dernier terme calculé.
2. Ajoute 1 à chaque terme obtenu.
3. Démontre la conjecture par récurrence.

## Étape clé
Remarquer que $u_n + 1$ vaut $2, 4, 8, 16, 32$.

## Corrigé
1. `termes(4)` renvoie `[1, 3, 7, 15, 31]`. La liste de départ a un élément et chaque passage en ajoute un : `termes(n)` contient $n + 1$ éléments, et $u_k$ est rangé à l'indice $k$.
2. Conjecture : $u_n = 2^{n+1} - 1$. Pour $n \in \mathbb{N}$, notons $P(n)$ : « $u_n = 2^{n+1} - 1$ ».
   - Initialisation : $u_0 = 1 = 2^1 - 1$.
   - Hérédité : si $u_n = 2^{n+1} - 1$, alors $u_{n+1} = 2(2^{n+1} - 1) + 1 = 2^{n+2} - 1$.

   Donc $u_n = 2^{n+1} - 1$ pour tout $n \in \mathbb{N}$. Autre méthode : $v_n = u_n + 1$ vérifie $v_{n+1} = 2v_n$, suite géométrique de premier terme 2.

## Erreurs fréquentes
- Annoncer $n$ éléments au lieu de $n + 1$.
- Se contenter de la conjecture tirée de la liste, sans démonstration.
