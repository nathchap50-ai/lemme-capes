---
id: inegalites-convexite-demo-1
type: demonstration
titre: "Jensen et l'inégalité arithmético-géométrique"
notions: [inegalites-convexite]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: [jensen-poids-quelconques]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction convexe sur un intervalle $I$.

1. Démontre par récurrence sur $n \geq 1$ : pour tous $x_1, \dots, x_n \in I$ et tous réels $\lambda_1, \dots, \lambda_n \geq 0$ de somme $1$, $\sum_{i=1}^n \lambda_i x_i \in I$ et $f\left(\sum_{i=1}^n \lambda_i x_i\right) \leq \sum_{i=1}^n \lambda_i f(x_i)$.
2. En déduire que, pour tous réels $x_1, \dots, x_n > 0$, $\sqrt[n]{x_1 x_2 \cdots x_n} \leq \frac{x_1 + \dots + x_n}{n}$.
3. Application : montre que pour tous $x, y, z > 0$, $(x + y + z)\left(\frac1x + \frac1y + \frac1z\right) \geq 9$.

## Indices
1. Dans l'hérédité, isole $\lambda_{n+1}$ et pose $\mu = 1 - \lambda_{n+1}$. Traite à part le cas $\mu = 0$.
2. Pour la question 2, quelle fonction concave transforme un produit en somme ?
3. Pour la question 3, applique la question 2 à $x, y, z$ puis à $\frac1x, \frac1y, \frac1z$ et multiplie.

## Étape clé
Réécrire $\sum_{i=1}^{n+1} \lambda_i x_i = \mu y + \lambda_{n+1} x_{n+1}$ avec $y = \sum_{i=1}^n \frac{\lambda_i}{\mu} x_i$, et vérifier que les nouveaux poids $\frac{\lambda_i}{\mu}$ sont positifs de somme $1$.

## Corrigé
**1. Initialisation** ($n = 1$) : $\lambda_1 = 1$, et les deux membres valent $f(x_1)$.

**Hérédité.** Supposons la propriété vraie au rang $n \geq 1$ et soient $x_1, \dots, x_{n+1} \in I$, $\lambda_1, \dots, \lambda_{n+1} \geq 0$ de somme $1$. Posons $\mu = 1 - \lambda_{n+1} = \sum_{i=1}^n \lambda_i \geq 0$.

- Si $\mu = 0$, tous les $\lambda_i$ ($i \leq n$) sont nuls, $\lambda_{n+1} = 1$, et l'inégalité se réduit à $f(x_{n+1}) \leq f(x_{n+1})$.
- Si $\mu > 0$, on pose $y = \sum_{i=1}^n \frac{\lambda_i}{\mu} x_i$. Les poids $\frac{\lambda_i}{\mu}$ sont positifs de somme $1$, donc par hypothèse de récurrence $y \in I$ et $f(y) \leq \sum_{i=1}^n \frac{\lambda_i}{\mu} f(x_i)$. Alors $\sum_{i=1}^{n+1} \lambda_i x_i = \mu y + (1 - \mu) x_{n+1}$ avec $\mu \in \,]0,1]$ : c'est un point du segment d'extrémités $y$ et $x_{n+1}$, donc de $I$ (un intervalle contient tout segment joignant deux de ses points). Par définition de la convexité puis par l'hypothèse de récurrence :
  $$
  f\left(\sum_{i=1}^{n+1} \lambda_i x_i\right) \leq \mu f(y) + \lambda_{n+1} f(x_{n+1}) \leq \sum_{i=1}^{n} \lambda_i f(x_i) + \lambda_{n+1} f(x_{n+1}).
  $$
  La propriété est vraie au rang $n+1$.

**2.** La fonction $\ln$ est deux fois dérivable sur $]0, +\infty[$ avec $\ln''(x) = -\frac{1}{x^2} < 0$ : elle est concave, donc $-\ln$ est convexe. La question 1 appliquée à $-\ln$ avec $\lambda_i = \frac1n$ donne
$$
\ln\left(\frac{x_1 + \dots + x_n}{n}\right) \geq \frac1n \sum_{i=1}^n \ln x_i = \ln\left(\sqrt[n]{x_1 \cdots x_n}\right).
$$
La fonction $\exp$ étant croissante, on obtient l'inégalité annoncée.

**3.** D'après la question 2 avec $n = 3$ : $x + y + z \geq 3\sqrt[3]{xyz}$ et $\frac1x + \frac1y + \frac1z \geq 3 \sqrt[3]{\frac{1}{xyz}}$. Les deux membres étant positifs, on peut multiplier : le produit est supérieur ou égal à $9 \sqrt[3]{xyz} \cdot \frac{1}{\sqrt[3]{xyz}} = 9$. L'égalité a lieu pour $x = y = z$.

## Erreurs fréquentes
- Oublier de vérifier que $\sum \lambda_i x_i$ reste dans $I$ : sans cela, $f\left(\sum \lambda_i x_i\right)$ n'a pas de sens.
- Diviser par $\mu$ sans traiter le cas $\mu = 0$.
- Appliquer Jensen à $\ln$ dans le mauvais sens : $\ln$ est concave, l'inégalité est renversée.
- Multiplier deux inégalités sans s'assurer que tous les membres sont positifs.
