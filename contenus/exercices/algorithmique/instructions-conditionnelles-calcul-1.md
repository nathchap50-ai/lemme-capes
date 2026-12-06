---
id: instructions-conditionnelles-calcul-1
type: calcul
titre: "Une fonction définie par morceaux"
notions: [instructions-conditionnelles]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'f(-2) = 2,\ f(0) = 0,\ f(2) = 4,\ f(3) = 6'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la fonction Python suivante.

```python
def f(x):
    if x < 0:
        y = -x
    elif x < 2:
        y = x ** 2
    else:
        y = 2 * x
    return y
```

1. Calcule `f(-2)`, `f(0)`, `f(2)` et `f(3)`.
2. Écris la fonction mathématique correspondante, définie par morceaux. Est-elle continue sur $\mathbb{R}$ ?

## Indices
1. Pour chaque valeur, regarde quel est le premier test vrai.
2. Le `elif x < 2` n'est examiné que si `x < 0` est faux : il correspond à $0 \leq x < 2$.
3. La continuité ne pose question qu'en $0$ et en $2$.

## Étape clé
Traduire l'ordre des tests en intervalles : $]-\infty, 0[$, $[0, 2[$ et $[2, +\infty[$.

## Corrigé
1. `f(-2)` : $-2 < 0$, donc $y = 2$. `f(0)` : $0 < 0$ est faux, $0 < 2$ est vrai, donc $y = 0$. `f(2)` : les deux tests sont faux, donc $y = 4$. `f(3)` : $y = 6$.
2. $f(x) = -x$ si $x < 0$, $f(x) = x^2$ si $0 \leq x < 2$, $f(x) = 2x$ si $x \geq 2$. Chaque morceau est continu sur son intervalle. En $0$ : $\lim_{x \to 0^-} (-x) = 0 = f(0)$. En $2$ : $\lim_{x \to 2^-} x^2 = 4 = f(2)$. Donc $f$ est continue sur $\mathbb{R}$.

## Erreurs fréquentes
- Lire le `elif x < 2` comme « $x < 2$ » sans tenir compte du test précédent.
- Oublier dans quel morceau tombent les bornes $0$ et $2$.
