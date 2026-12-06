---
id: algorithmes-arithmetiques-demo-1
type: demonstration
titre: "Terminaison et correction de l'algorithme d'Euclide"
notions: [algorithmes-arithmetiques]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la fonction suivante, appelée avec deux entiers naturels `a` et `b` non tous deux nuls.

```python
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

1. Démontre que, si $b \neq 0$ et $r$ est le reste de la division euclidienne de $a$ par $b$, alors $\mathrm{pgcd}(a, b) = \mathrm{pgcd}(b, r)$.
2. Démontre que la boucle s'arrête.
3. Démontre que la fonction renvoie $\mathrm{pgcd}(a, b)$.

## Indices
1. Écris $a = bq + r$ et montre que les couples $(a, b)$ et $(b, r)$ ont les mêmes diviseurs communs.
2. Compare la nouvelle valeur de `b` à l'ancienne.
3. Quel est le PGCD d'un couple $(a, 0)$ avec $a \neq 0$ ?

## Étape clé
L'invariant « le PGCD du couple courant est celui du couple de départ » et le variant `b`.

## Corrigé
1. Écrivons $a = bq + r$. Si $d$ divise $a$ et $b$, il divise $r = a - bq$. Si $d$ divise $b$ et $r$, il divise $a = bq + r$. Les couples $(a, b)$ et $(b, r)$ ont donc les mêmes diviseurs communs, d'où le même PGCD.

2. Tant qu'on entre dans la boucle, $b \neq 0$, donc $b \geq 1$, et la nouvelle valeur de `b` est le reste $r$, qui vérifie $0 \leq r < b$. Les valeurs successives de `b` forment une suite strictement décroissante d'entiers naturels : elle est finie, donc `b` finit par valoir 0 et la boucle s'arrête.

3. Notons $(a_0, b_0)$ le couple de départ. Invariant : le couple courant $(a, b)$ est formé d'entiers naturels non tous deux nuls et $\mathrm{pgcd}(a, b) = \mathrm{pgcd}(a_0, b_0)$. C'est vrai au départ ; un passage remplace $(a, b)$ par $(b, r)$ avec $b \neq 0$, ce qui conserve le PGCD d'après la question 1. À la sortie, $b = 0$, donc $a \neq 0$ et $\mathrm{pgcd}(a, 0) = a$ : la fonction renvoie $\mathrm{pgcd}(a_0, b_0)$.

Si $a < b$ au départ, le premier passage échange les deux nombres, puisque le reste de $a$ par $b$ est alors $a$.

## Erreurs fréquentes
- Affirmer que `a` décroît : c'est `b` qui sert de variant.
- Oublier de justifier $\mathrm{pgcd}(a, 0) = a$, qui demande $a \neq 0$.
