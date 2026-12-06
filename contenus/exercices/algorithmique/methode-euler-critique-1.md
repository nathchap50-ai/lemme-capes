---
id: methode-euler-critique-1
type: critique
titre: "Le temps avance trop tôt"
notions: [methode-euler]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [euler-mauvais-instant]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève programme la méthode d'Euler et justifie son programme. Trouve la ligne fautive de sa justification, puis donne un exemple où le programme se trompe.

```python
def euler(F, t0, y0, h, n):
    t = t0
    y = y0
    for k in range(n):
        t = t + h
        y = y + h * F(t, y)
    return y
```

## Raisonnement
1. Avant la boucle, `t` et `y` valent $t_0$ et $y_0$.
2. Au passage numéro $k$, `t` passe de $t_k$ à $t_{k+1} = t_k + h$.
3. Puis `y` passe de $y_k$ à $y_k + h\,F(t_k, y_k) = y_{k+1}$.
4. Après $n$ passages, la fonction renvoie $y_n$.

## Indices
1. Quand `y` est calculé, que contient `t` ?
2. Essaie $F(t, y) = t$, $t_0 = 0$, $y_0 = 0$, $h = 0{,}5$, $n = 2$.
3. Pourquoi l'erreur passe-t-elle inaperçue pour $y' = y$ ?

## Étape clé
`t` est mis à jour avant `y` : on calcule $h\,F(t_{k+1}, y_k)$.

## Corrigé
**La ligne 3 est fausse.** Quand `y = y + h * F(t, y)` s'exécute, `t` vaut déjà $t_{k+1}$ : le programme calcule $y_k + h\,F(t_{k+1}, y_k)$, ce qui n'est pas le schéma d'Euler.

**Exemple.** Pour $F(t, y) = t$, $t_0 = y_0 = 0$, $h = 0{,}5$ et $n = 2$ : le schéma d'Euler donne $y_1 = 0$ puis $y_2 = 0{,}25$, alors que le programme donne $0{,}25$ puis $0{,}75$.

Pour $y' = y$, $F$ ne dépend pas de $t$ : l'erreur ne se voit pas, d'où l'intérêt de tester sur un exemple où $F$ dépend de $t$.

Correction : échanger les deux lignes de la boucle (calculer `y` d'abord), ou écrire `t, y = t + h, y + h * F(t, y)`.

## Erreurs fréquentes
- Accuser la ligne 2 : la mise à jour de `t` est juste en elle-même, c'est son ordre qui pose problème.
- Valider le programme sur $y' = y$ seulement.
