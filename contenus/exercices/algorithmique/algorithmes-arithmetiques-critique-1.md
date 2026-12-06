---
id: algorithmes-arithmetiques-critique-1
type: critique
titre: "Une preuve de primalité qui oublie un cas"
notions: [algorithmes-arithmetiques]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [borne-stricte-primalite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève a écrit le test de primalité suivant, pour un entier $n \geq 2$, et en donne une preuve. Trouve la ligne fautive, puis donne les entiers pour lesquels la fonction se trompe.

```python
def est_premier(n):
    d = 2
    while d * d < n:
        if n % d == 0:
            return False
        d = d + 1
    return True
```

## Raisonnement
1. Si $n \geq 2$ n'est pas premier, on peut écrire $n = ab$ avec $2 \leq a \leq b$.
2. Alors $a^2 \leq ab = n$.
3. Donc $a^2 < n$, et la boucle teste l'entier $a$ (ou un diviseur plus petit) avant de s'arrêter.
4. La fonction renvoie donc `False` pour tout $n$ non premier, et `True` pour tout $n$ premier.

## Indices
1. Quand a-t-on $a^2 = n$ ?
2. Teste la fonction avec $n = 9$.
3. Si $n = a^2$ avec $a$ non premier, $a$ a-t-il un diviseur plus petit qui sera testé ?

## Étape clé
L'inégalité $a^2 \leq n$ ne donne $a^2 < n$ que si $a < b$ ; le cas $a = b$, c'est-à-dire $n = a^2$, échappe à la boucle.

## Corrigé
**La ligne 3 est fausse.** De $a^2 \leq n$ on ne peut pas déduire $a^2 < n$ : si $a = b$, alors $n = a^2$. Par exemple, pour $n = 9$, la boucle teste $d = 2$ puis s'arrête car $3 \times 3 < 9$ est faux ; la fonction renvoie `True`.

**Entiers mal classés.** Si $n$ est composé et n'est pas le carré d'un nombre premier, son plus petit facteur premier $p$ vérifie $p^2 < n$ : il est testé et la fonction renvoie `False`. En effet, $n = pm$ avec $m \geq p$ ; si $m = p$, $n = p^2$ ; sinon $p^2 < pm = n$. Les entiers mal classés sont donc exactement les carrés de nombres premiers : 4, 9, 25, 49, …

Correction : `while d * d <= n:`.

## Erreurs fréquentes
- Accuser la ligne 2 : l'inégalité large est juste.
- Croire que tous les carrés parfaits sont mal classés : pour $n = 36$, le diviseur 2 est testé.
