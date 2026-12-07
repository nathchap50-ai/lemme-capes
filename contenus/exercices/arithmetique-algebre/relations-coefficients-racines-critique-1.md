---
id: relations-coefficients-racines-critique-1
type: critique
titre: "Le signe du produit des racines"
notions: [relations-coefficients-racines]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [signe-relations-coefficients]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève calcule le produit des racines de $P = X^3 + 2X^2 - X + 5$. Trouve la ligne fautive et corrige.

## Raisonnement
1. $P$ est réel de degré $3$ : il a une racine réelle (valeurs intermédiaires), et le quotient de degré $2$ a deux racines complexes ; d'où trois racines complexes $x_1, x_2, x_3$ comptées avec multiplicité.
2. Comme $P$ est unitaire, $P = (X - x_1)(X - x_2)(X - x_3)$.
3. Le coefficient constant de ce produit est $x_1x_2x_3$.
4. Donc $x_1x_2x_3 = 5$.

## Indices
1. Développe $(X - x_1)(X - x_2)(X - x_3)$ et regarde seulement le terme constant.
2. Combien de signes « moins » se multiplient ?

## Étape clé
Le terme constant de $\prod_{i=1}^{n} (X - x_i)$ est $(-1)^n x_1 \cdots x_n$.

## Corrigé
**La ligne 3 est fausse** : le terme constant est $(-x_1)(-x_2)(-x_3) = -x_1x_2x_3$.

En identifiant avec $5$ : $-x_1x_2x_3 = 5$, donc $x_1x_2x_3 = -5$. C'est la formule $\sigma_3 = (-1)^3 \frac{a_0}{a_3} = -5$.
