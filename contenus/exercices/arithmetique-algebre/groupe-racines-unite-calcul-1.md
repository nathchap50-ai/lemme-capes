---
id: groupe-racines-unite-calcul-1
type: calcul
titre: "Produit des racines n-ièmes de l'unité"
notions: [groupe-racines-unite, relations-coefficients-racines]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '(-1)^{n+1}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 1$. Calcule le produit $\displaystyle P_n = \prod_{z \in \mathbb{U}_n} z$ de deux façons : à l'aide de l'écriture exponentielle, puis à l'aide des relations entre coefficients et racines de $X^n - 1$.

## Indices
1. $\prod_{k=0}^{n-1} e^{2ik\pi/n} = \exp\left(\frac{2i\pi}{n} \sum_{k=0}^{n-1} k\right)$.
2. $\sum_{k=0}^{n-1} k = \frac{n(n-1)}{2}$.
3. $X^n - 1 = \prod_{z \in \mathbb{U}_n} (X - z)$ : compare les coefficients constants.

## Étape clé
Le terme constant de $\prod (X - z)$ est $(-1)^n \prod z$.

## Corrigé
**Exponentielle.**
$$
P_n = \exp\left(\frac{2i\pi}{n} \cdot \frac{n(n-1)}{2}\right) = e^{i\pi(n-1)} = (-1)^{n-1}.
$$

**Coefficients.** Les racines de $X^n - 1$ sont les $n$ éléments distincts de $\mathbb{U}_n$, donc $X^n - 1 = \prod_{z \in \mathbb{U}_n} (X - z)$. Le coefficient constant vaut d'un côté $-1$, de l'autre $(-1)^n P_n$. Donc $P_n = (-1)^{n+1}$, ce qui coïncide avec $(-1)^{n-1}$.

Contrôle : $n = 2$, $1 \times (-1) = -1$ ; $n = 3$, $1 \times j \times j^2 = j^3 = 1$.
