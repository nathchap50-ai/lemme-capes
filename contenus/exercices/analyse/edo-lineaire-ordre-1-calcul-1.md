---
id: edo-lineaire-ordre-1-calcul-1
type: calcul
titre: "Variation de la constante"
notions: [edo-lineaire-ordre-1]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [signe-exponentielle-edo]
reponse: 'y(x)=x^2\ln x-x^2+x'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous sur $I = \,]0,+\infty[$ le problème de Cauchy

$$
xy' - y = x^2\ln x, \qquad y(1) = 0 .
$$

## Indices
1. Sur $I$, divise par $x$ pour obtenir la forme $y' + a(x)y = b(x)$.
2. Une primitive de $a(x) = -\frac1x$ sur $I$ est $-\ln x$ ; les solutions homogènes sont donc les $\lambda x$.
3. Cherche une solution particulière $y = C(x)\,x$ ; tu dois trouver $C'(x) = \ln x$.
4. Une primitive de $\ln$ est $x \mapsto x\ln x - x$.

## Étape clé
La variation de la constante : après substitution de $y = C(x)x$, les termes en $C$ doivent disparaître et il reste $C'(x)x = x\ln x$.

## Corrigé
Sur $I$, $x \neq 0$ et l'équation équivaut à $y' - \frac1x y = x\ln x$, avec $a : x \mapsto -\frac1x$ et $b : x \mapsto x\ln x$ continues sur l'intervalle $I$.

**Équation homogène.** $A(x) = -\ln x$ est une primitive de $a$ sur $I$, donc les solutions de $y' - \frac{y}{x} = 0$ sont les $x \mapsto \lambda e^{\ln x} = \lambda x$.

**Solution particulière.** Pour $y(x) = C(x)x$ avec $C$ dérivable : $y' - \frac yx = C'(x)x + C(x) - C(x) = C'(x)x$. L'équation devient $C'(x) = \ln x$ ; on choisit $C(x) = x\ln x - x$, d'où $y_p(x) = x^2\ln x - x^2$.

**Solutions sur $I$** : $y(x) = x^2\ln x - x^2 + \lambda x$, $\lambda \in \mathbb{R}$.

**Condition initiale.** $y(1) = 0 - 1 + \lambda = 0$ donne $\lambda = 1$. L'unique solution est

$$
y(x) = x^2\ln x - x^2 + x .
$$

**Vérification.** $y'(x) = 2x\ln x + x - 2x + 1 = 2x\ln x - x + 1$, donc $xy' - y = 2x^2\ln x - x^2 + x - x^2\ln x + x^2 - x = x^2\ln x$, et $y(1) = 0$.

## Erreurs fréquentes
- Oublier de diviser par $x$ et prendre $b(x) = x^2\ln x$ dans la formule de variation de la constante.
- Écrire les solutions homogènes $\frac{\lambda}{x}$ (erreur de signe sur $A$).
- Déterminer $\lambda$ avec la seule solution homogène, avant d'ajouter $y_p$.
