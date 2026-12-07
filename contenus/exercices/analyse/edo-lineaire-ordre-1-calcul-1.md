---
id: edo-lineaire-ordre-1-calcul-1
type: calcul
titre: "Variation de la constante sur ]−1, 1["
notions: [edo-lineaire-ordre-1]
utilise: [fonctions-trigonometriques-reciproques]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'y(x)=\frac{\arcsin x}{\sqrt{1-x^2}}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous sur $I = \,]-1, 1[$ le problème de Cauchy

$$
(1 - x^2)\,y' - x\,y = 1, \qquad y(0) = 0 .
$$

## Indices
1. Sur $I$, $1 - x^2 \neq 0$ : divise pour obtenir la forme $y' + a(x)y = b(x)$.
2. Une primitive de $a(x) = -\frac{x}{1-x^2}$ sur $I$ est $\frac12\ln(1 - x^2)$.
3. Les solutions homogènes sont les $\frac{\lambda}{\sqrt{1-x^2}}$ ; cherche une solution particulière $y = \frac{C(x)}{\sqrt{1-x^2}}$.
4. Tu dois trouver $C'(x) = \frac{1}{\sqrt{1-x^2}}$ : reconnais une dérivée usuelle.

## Étape clé
La variation de la constante : après substitution de $y = C(x)(1-x^2)^{-1/2}$, les termes en $C$ disparaissent et il reste $C'(x) = (1-x^2)^{-1/2}$, dont $\arcsin$ est une primitive.

## Corrigé
Sur $I$, $1 - x^2 > 0$ et l'équation équivaut à

$$
y' + a(x)\,y = b(x), \qquad a(x) = -\frac{x}{1-x^2}, \quad b(x) = \frac{1}{1-x^2},
$$

avec $a$ et $b$ continues sur l'intervalle $I$.

**Équation homogène.** $A(x) = \frac12\ln(1-x^2)$ est une primitive de $a$ sur $I$ (sa dérivée est $\frac12\cdot\frac{-2x}{1-x^2}$). Les solutions homogènes sont les $x \mapsto \lambda e^{-A(x)} = \dfrac{\lambda}{\sqrt{1-x^2}}$.

**Solution particulière.** On cherche $y = C(x)e^{-A(x)}$ avec $C$ dérivable ; la méthode donne $C'(x) = b(x)e^{A(x)} = \dfrac{\sqrt{1-x^2}}{1-x^2} = \dfrac{1}{\sqrt{1-x^2}}$. On choisit $C = \arcsin$, d'où $y_p(x) = \dfrac{\arcsin x}{\sqrt{1-x^2}}$.

**Solutions sur $I$** : $y(x) = \dfrac{\arcsin x + \lambda}{\sqrt{1-x^2}}$, $\lambda \in \mathbb{R}$.

**Condition initiale.** $y(0) = \lambda = 0$. L'unique solution est

$$
y(x) = \frac{\arcsin x}{\sqrt{1-x^2}} .
$$

**Vérification.** $y'(x) = \dfrac{1}{1-x^2} + \arcsin x \cdot \dfrac{x}{(1-x^2)^{3/2}} = \dfrac{1 + x\,y(x)}{1-x^2}$, donc $(1-x^2)y' - xy = 1$, et $y(0) = 0$.

## Erreurs fréquentes
- Prendre $b(x) = 1$ dans la formule de variation de la constante, sans avoir divisé par $1 - x^2$.
- Erreur de signe sur $A$ : solutions homogènes écrites $\lambda\sqrt{1-x^2}$.
- Déterminer $\lambda$ avec la seule solution homogène, avant d'ajouter $y_p$.
