---
id: edo-ordre-2-coefficients-constants-demo-1
type: demonstration
titre: "Le cas de la racine double"
notions: [edo-ordre-2-coefficients-constants, edo-lineaire-ordre-1]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [racine-double-sans-facteur-x]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b, c$ réels, $a \neq 0$, tels que $b^2 - 4ac = 0$, et $r = -\frac{b}{2a}$ la racine double de $ar^2 + br + c = 0$.

1. Soit $y$ deux fois dérivable sur $\mathbb{R}$ et $z(x) = y(x)e^{-rx}$. Exprime $ay'' + by' + cy$ à l'aide de $z$ et de ses dérivées.
2. Déduis-en que les solutions de $ay'' + by' + cy = 0$ sur $\mathbb{R}$ sont exactement les fonctions $x \mapsto (\lambda x + \mu)e^{rx}$, $(\lambda,\mu) \in \mathbb{R}^2$.
3. Montre que, pour tous réels $y_0, y_1$, il existe une unique solution telle que $y(0) = y_0$ et $y'(0) = y_1$.

## Indices
1. Écris $y = ze^{rx}$ et dérive deux fois avec la formule du produit.
2. Regroupe selon $z''$, $z'$, $z$ : les coefficients font apparaître $ar^2 + br + c$ et $2ar + b$.
3. Que valent ces deux nombres pour une racine double ?
4. Une fonction de dérivée seconde nulle sur $\mathbb{R}$ est affine : justifie-le par deux applications du résultat « dérivée nulle sur un intervalle ».

## Étape clé
Le calcul de la question 1 : pour une racine double, les coefficients de $z$ **et** de $z'$ s'annulent, il ne reste que $az''$.

## Corrigé
**1.** $z$ est deux fois dérivable (produit de fonctions qui le sont) et $y = ze^{rx}$. Alors $y' = (z' + rz)e^{rx}$ et $y'' = (z'' + 2rz' + r^2z)e^{rx}$, donc

$$
ay'' + by' + cy = \bigl(az'' + (2ar + b)z' + (ar^2 + br + c)z\bigr)e^{rx} .
$$

**2.** Pour la racine double $r = -\frac{b}{2a}$ : $ar^2 + br + c = 0$ et $2ar + b = 0$. Donc $ay'' + by' + cy = az''e^{rx}$, et comme $a \neq 0$ et $e^{rx} \neq 0$,

$$
y \text{ solution} \iff z'' = 0 \text{ sur } \mathbb{R} .
$$

Si $z'' = 0$ sur l'intervalle $\mathbb{R}$, $z'$ est constante, égale à un réel $\lambda$ ; alors $(z - \lambda x)' = 0$, donc $z(x) = \lambda x + \mu$. Réciproquement, toute fonction affine a une dérivée seconde nulle. Les solutions sont donc les $y(x) = (\lambda x + \mu)e^{rx}$.

**3.** Pour $y(x) = (\lambda x + \mu)e^{rx}$, $y(0) = \mu$ et $y'(x) = (\lambda + r(\lambda x + \mu))e^{rx}$, donc $y'(0) = \lambda + r\mu$. Les conditions donnent $\mu = y_0$ et $\lambda = y_1 - ry_0$ : un unique couple, donc une unique solution.

## Erreurs fréquentes
- Affirmer « $xe^{rx}$ est solution » sans le démontrer, ni prouver qu'on obtient **toutes** les solutions.
- Oublier de justifier que $z'' = 0$ entraîne $z$ affine (il faut travailler sur un intervalle).
- Se tromper dans $y''$ : le terme $2rz'$ est souvent oublié.
