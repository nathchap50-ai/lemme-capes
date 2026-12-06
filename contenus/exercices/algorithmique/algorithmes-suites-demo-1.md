---
id: algorithmes-suites-demo-1
type: demonstration
titre: "Le doublement d'un capital : la boucle s'arrête"
notions: [algorithmes-suites]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la fonction `seuil` suivante.

```python
def seuil():
    n = 0
    c = 1
    while c < 2:
        c = c * 1.05
        n = n + 1
    return n
```

On raisonne sur les nombres réels, sans tenir compte des arrondis.

1. Démontre que, pour tout $n \in \mathbb{N}$, $1{,}05^n \geq 1 + 0{,}05\,n$.
2. En déduis que la boucle s'arrête après au plus 20 passages.
3. Démontre que la fonction renvoie le plus petit entier $n$ tel que $1{,}05^n \geq 2$.

## Indices
1. C'est l'inégalité de Bernoulli : raisonne par récurrence.
2. Invariant : après $n$ passages, `c` vaut $1{,}05^n$.
3. À la sortie, que sait-on des passages précédents ?

## Étape clé
L'invariant « `c` vaut $1{,}05^n$ et $1{,}05^k < 2$ pour tout $k < n$ ».

## Corrigé
1. Pour $n = 0$ : $1 \geq 1$. Si $1{,}05^n \geq 1 + 0{,}05\,n$, alors $1{,}05^{n+1} \geq 1{,}05\,(1 + 0{,}05\,n) = 1 + 0{,}05\,(n+1) + 0{,}0025\,n \geq 1 + 0{,}05\,(n+1)$.

2. Invariant : après $n$ passages, `c` vaut $1{,}05^n$ (vrai pour $n = 0$, et chaque passage multiplie `c` par $1{,}05$ et augmente `n` de 1). D'après 1, $1{,}05^{20} \geq 2$ : si la boucle avait déjà fait 20 passages, la condition `c < 2` serait fausse. La boucle fait donc au plus 20 passages.

3. On entre dans un passage seulement si `c < 2`. Donc, à la sortie, on a $1{,}05^k < 2$ pour tous les rangs $k < n$ examinés, et $1{,}05^n \geq 2$. La valeur renvoyée est le plus petit entier $n$ tel que $1{,}05^n \geq 2$ ; le calcul donne 15.

## Erreurs fréquentes
- Justifier l'arrêt par « $1{,}05^n$ augmente » : une suite croissante peut rester sous 2 (par exemple $2 - \frac{1}{n+1}$).
- Oublier de montrer que le rang renvoyé est le **plus petit**.
