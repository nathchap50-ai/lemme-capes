---
id: edo-variables-separables-critique-1
type: critique
titre: "Équation logistique au-dessus de l'équilibre"
notions: [edo-variables-separables, primitives-fractions-rationnelles]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [separation-sans-solutions-constantes]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On étudie le problème $y' = y(1-y)$, $y(0) = 2$. Un candidat conclut qu'il n'a pas de solution. Repère la ligne fausse, explique l'erreur, puis résous le problème.

## Raisonnement
1. Les fonctions constantes $0$ et $1$ sont solutions de l'équation ; elles ne vérifient pas $y(0) = 2$.
2. La fonction $y \mapsto y(1-y)$ est de classe $C^1$ : une solution non constante ne prend jamais les valeurs $0$ et $1$. Comme $y(0) = 2$, par valeurs intermédiaires, $y(x) > 1$ sur tout son intervalle de définition.
3. Pour $y \notin \{0,1\}$, $\dfrac{1}{y(1-y)} = \dfrac1y + \dfrac{1}{1-y}$.
4. Une primitive de $y \mapsto \dfrac{1}{y(1-y)}$ est $y \mapsto \ln\dfrac{y}{1-y}$.
5. Donc il existe $C$ tel que $\dfrac{y(x)}{1-y(x)} = e^{x+C} > 0$ pour tout $x$.
6. Or en $x = 0$, $\dfrac{y(0)}{1-y(0)} = -2 < 0$ : contradiction, le problème n'a pas de solution.

## Indices
1. Pour $y > 1$, l'expression de la ligne 4 a-t-elle un sens ?
2. Une primitive de $y \mapsto \frac{1}{1-y}$ est $y \mapsto -\ln\lvert 1-y\rvert$.
3. Sur $]1,+\infty[$, écris la primitive avec $\ln\frac{y}{y-1}$, puis reprends la résolution.

## Étape clé
Le logarithme d'une primitive de type $\frac{u'}{u}$ porte une valeur absolue : sur $]1,+\infty[$, $\frac{y}{1-y} < 0$ et $\ln\frac{y}{1-y}$ n'est pas défini.

## Corrigé
Les lignes 1 à 3 sont justes. La **ligne 4** est fausse : une primitive de $y \mapsto \frac1y + \frac1{1-y}$ est $y \mapsto \ln\lvert y\rvert - \ln\lvert 1-y\rvert$. Sur l'intervalle $]1,+\infty[$ où vit la solution (ligne 2), c'est $G(y) = \ln\dfrac{y}{y-1}$, et non $\ln\frac{y}{1-y}$, qui n'y est pas défini. Les lignes 5 et 6 en découlent et tombent avec elle.

**Résolution.** Sur l'intervalle $K$ de définition de la solution, $(G\circ y)'(x) = \frac{y'(x)}{y(x)(1-y(x))} = 1$, donc $G(y(x)) = x + C$. En $x = 0$, $C = \ln\frac21 = \ln 2$. Ainsi $\frac{y(x)}{y(x)-1} = 2e^{x}$, d'où $y(x) = 2e^x(y(x) - 1)$ et

$$
y(x) = \frac{2e^x}{2e^x - 1} = \frac{1}{1 - \frac12 e^{-x}} .
$$

Cette expression est strictement supérieure à $1$ exactement lorsque $2e^x > 1$, c'est-à-dire $x > -\ln 2$. La solution est définie sur $]-\ln 2,+\infty[$ ; elle tend vers $+\infty$ en $(-\ln 2)^+$ et vers $1$ en $+\infty$.

**Vérification.** Avec $u = \frac12e^{-x}$, $u' = -u$ et $y = \frac{1}{1-u}$ : $y' = \frac{u'}{(1-u)^2} = \frac{-u}{(1-u)^2}$, et $y(1-y) = \frac{1}{1-u}\cdot\frac{-u}{1-u}$, ce qui est égal. De plus $y(0) = \frac{1}{1 - 1/2} = 2$.

## Erreurs fréquentes
- Écrire $\ln\frac{y}{1-y}$ par habitude, valable seulement pour $0 < y < 1$.
- Conclure à l'absence de solution au lieu de remettre en cause un calcul.
- Donner la solution sur $\mathbb{R}$ : le dénominateur $2e^x - 1$ s'annule en $-\ln 2$.
