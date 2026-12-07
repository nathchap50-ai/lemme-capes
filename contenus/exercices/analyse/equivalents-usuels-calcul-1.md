---
id: equivalents-usuels-calcul-1
type: calcul
titre: "Une forme indéterminée de type un puissance infini"
notions: [equivalents-usuels]
geste: appliquer
difficulte: 3
duree: 15
profils: []
confusions: [o-un-egal-zero, composer-un-equivalent]
reponse: 'e'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine $\displaystyle\lim_{n \to +\infty} \left(\frac{\ln(n+1)}{\ln n}\right)^{n\ln n}$.

## Indices
1. Pour $n \geq 2$, la base est strictement positive : écris la puissance sous forme exponentielle.
2. Écris $\ln(n+1) = \ln n + \ln\left(1 + \frac1n\right)$, puis la base sous la forme $1 + w_n$ avec $w_n \to 0$.
3. Utilise deux fois $\ln(1+u) \sim u$ quand $u \to 0$, en vérifiant à chaque fois les hypothèses de la substitution.

## Étape clé
On cherche un **équivalent de l'exposant** $n\ln n \cdot \ln(1 + w_n)$, où $w_n = \frac{\ln(1 + 1/n)}{\ln n}$, puis on passe à la limite dans l'exponentielle, qui est continue. On ne compose jamais un équivalent par $\exp$.

## Corrigé
Pour $n \geq 2$, $\ln n > 0$ et $\ln(n+1) > \ln n$, donc la base est strictement supérieure à $1$ et

$$
\left(\frac{\ln(n+1)}{\ln n}\right)^{n\ln n} = \exp\bigl(n\ln n \cdot \ln(1 + w_n)\bigr), \qquad w_n = \frac{\ln(n+1) - \ln n}{\ln n} = \frac{\ln\left(1 + \frac1n\right)}{\ln n} .
$$

**Équivalent de $w_n$.** $\frac1n \to 0$ et $\frac1n \neq 0$ : par substitution dans $\ln(1+u) \sim u$, $\ln\left(1 + \frac1n\right) \sim \frac1n$. Par quotient d'équivalents, $w_n \sim \dfrac{1}{n\ln n}$.

**Équivalent de $\ln(1 + w_n)$.** On a $w_n > 0$ et $w_n \to 0$ (son équivalent tend vers $0$). Par substitution, $\ln(1 + w_n) \sim w_n$, donc, par transitivité, $\ln(1 + w_n) \sim \dfrac{1}{n\ln n}$.

**L'exposant.** Par produit d'équivalents,

$$
n\ln n \cdot \ln(1 + w_n) \sim n\ln n \cdot \frac{1}{n\ln n} = 1 .
$$

Une suite équivalente à la constante non nulle $1$ tend vers $1$. Par continuité de $\exp$ en $1$ :

$$
\lim_{n \to +\infty}\left(\frac{\ln(n+1)}{\ln n}\right)^{n\ln n} = e .
$$

## Erreurs fréquentes
- Conclure à $1$ parce que la base tend vers $1$ : c'est confondre $1 + o(1)$ avec $1$, alors que l'exposant $n\ln n$ amplifie l'écart.
- Écrire $\ln(n+1) \sim \ln n$ puis remplacer la base par $1$ : l'équivalent est juste, mais il perd exactement l'information utile, l'écart $w_n$.
- Substituer dans $\ln(1+u) \sim u$ sans vérifier que $w_n \to 0$ et $w_n \neq 0$.
