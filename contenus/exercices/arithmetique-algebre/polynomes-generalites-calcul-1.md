---
id: polynomes-generalites-calcul-1
type: calcul
titre: "Une équation fonctionnelle polynomiale"
notions: [polynomes-generalites]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'P = \frac{X(X-1)}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les polynômes $P \in \mathbb{R}[X]$ tels que $P(X + 1) - P(X) = X$ et $P(0) = 0$.

## Indices
1. Si $\deg P = n \geq 1$ et $P$ a pour coefficient dominant $a$, quel est le terme de plus haut degré de $P(X + 1) - P(X)$ ?
2. Déduis-en $\deg P = 2$ et cherche $P = aX^2 + bX + c$.
3. Pour l'unicité, regarde les valeurs de $P$ aux entiers naturels.

## Étape clé
Le degré baisse de $1$ : si $P = aX^n + \cdots$ avec $n \geq 1$, alors $P(X + 1) - P(X) = naX^{n-1} + \cdots$.

## Corrigé
**Degré.** $P$ n'est pas constant (sinon $P(X + 1) - P(X) = 0 \neq X$). Si $P = aX^n + (\text{termes de degré} < n)$ avec $n \geq 1$ et $a \neq 0$, alors $(X + 1)^n - X^n = nX^{n-1} + \cdots$ donne $P(X + 1) - P(X) = naX^{n-1} + (\text{degré} < n - 1)$. Il faut $n - 1 = 1$ et $na = 1$ : $n = 2$, $a = \frac12$.

**Coefficients.** Avec $P = \frac12 X^2 + bX + c$ : $P(X + 1) - P(X) = \frac12(2X + 1) + b = X + \frac12 + b$. Il faut $b = -\frac12$, et $P(0) = 0$ donne $c = 0$. Donc
$$
P = \frac12 X^2 - \frac12 X = \frac{X(X - 1)}{2}.
$$
Contrôle : $\frac{(X + 1)X}{2} - \frac{X(X - 1)}{2} = \frac{X \times 2}{2} = X$.

L'analyse montre que c'est la seule solution. On retrouve $\sum_{k=0}^{n-1} k = P(n) - P(0) = \frac{n(n-1)}{2}$ par télescopage.
