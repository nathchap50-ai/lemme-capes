---
id: factorisation-r-c-calcul-1
type: calcul
titre: "Factoriser X⁶ − 1"
notions: [factorisation-r-c]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '(X - 1)(X + 1)(X^2 + X + 1)(X^2 - X + 1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Décompose $X^6 - 1$ en produit de facteurs irréductibles dans $\mathbb{C}[X]$, puis dans $\mathbb{R}[X]$.

## Indices
1. Les racines sont les racines sixièmes de l'unité $e^{ik\pi/3}$, $k \in \llbracket 0, 5 \rrbracket$.
2. Regroupe les racines conjuguées $e^{\pm i\pi/3}$ et $e^{\pm 2i\pi/3}$.
3. $(X - z)(X - \bar z) = X^2 - 2\operatorname{Re}(z)X + |z|^2$.

## Étape clé
Le regroupement des conjuguées : $\cos\frac{\pi}{3} = \frac12$ et $\cos\frac{2\pi}{3} = -\frac12$.

## Corrigé
Dans $\mathbb{C}[X]$ : $X^6 - 1 = \prod_{k=0}^{5} (X - e^{ik\pi/3})$.

Dans $\mathbb{R}[X]$ : les racines réelles sont $1$ et $-1$. On regroupe :
$$
(X - e^{i\pi/3})(X - e^{-i\pi/3}) = X^2 - X + 1, \qquad (X - e^{2i\pi/3})(X - e^{-2i\pi/3}) = X^2 + X + 1.
$$
Les deux trinômes ont pour discriminant $-3 < 0$. Donc
$$
X^6 - 1 = (X - 1)(X + 1)(X^2 + X + 1)(X^2 - X + 1).
$$
Contrôle : $(X^2 + X + 1)(X^2 - X + 1) = (X^2 + 1)^2 - X^2 = X^4 + X^2 + 1$, et $(X^2 - 1)(X^4 + X^2 + 1) = X^6 - 1$.
