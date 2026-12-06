---
id: variables-affectation-critique-1
type: critique
titre: "Deux suites mises à jour dans le mauvais ordre"
notions: [variables-affectation]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [affectations-simultanees]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Les suites $(u_n)$ et $(v_n)$ sont définies par $u_0 = 1$, $v_0 = 2$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = u_n + v_n$ et $v_{n+1} = u_n - v_n$. Un élève écrit :

```python
def suites(n):
    u = 1
    v = 2
    for k in range(n):
        u = u + v
        v = u - v
    return u, v
```

Il justifie son programme ainsi. Trouve la ligne fautive, puis corrige le programme.

## Raisonnement
1. Avant la boucle, `u` et `v` valent $u_0$ et $v_0$.
2. Au premier passage, `u = u + v` donne à `u` la valeur $u_0 + v_0 = u_1$.
3. Puis `v = u - v` donne à `v` la valeur $u_0 - v_0 = v_1$.
4. De même, après $k$ passages, `u` et `v` valent $u_k$ et $v_k$ ; la fonction renvoie $(u_n, v_n)$.

## Indices
1. Quand la ligne `v = u - v` s'exécute, que contient `u` ?
2. Calcule à la main `suites(1)` et compare avec $u_1 = 3$, $v_1 = -1$.

## Étape clé
La seconde affectation utilise la **nouvelle** valeur de `u`.

## Corrigé
**La ligne 3 est fausse.** Quand `v = u - v` s'exécute, `u` contient déjà $u_1 = u_0 + v_0$. Donc `v` reçoit $u_1 - v_0 = u_0$, et non $v_1 = u_0 - v_0$. Avec les valeurs de l'énoncé, `suites(1)` renvoie $(3, 1)$ au lieu de $(3, -1)$.

Correction, avec l'affectation simultanée :

```python
def suites(n):
    u, v = 1, 2
    for k in range(n):
        u, v = u + v, u - v
    return u, v
```

On peut aussi passer par une variable auxiliaire : `w = u`, `u = u + v`, `v = w - v`.

## Erreurs fréquentes
- Accuser la ligne 2 : la première affectation est correcte.
- Échanger simplement l'ordre des deux lignes : `v` serait juste, mais `u` serait calculé avec la nouvelle valeur de `v`.
