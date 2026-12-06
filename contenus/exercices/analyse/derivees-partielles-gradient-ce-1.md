---
id: derivees-partielles-gradient-ce-1
type: contre-exemple
titre: "Dérivées partielles partout, discontinue en un point"
notions: [derivees-partielles-gradient, fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [derivees-partielles-donc-continue]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Donne une fonction $f : \mathbb{R}^2 \to \mathbb{R}$ qui admet des dérivées partielles $\partial_1 f$ et $\partial_2 f$ **en tout point** de $\mathbb{R}^2$, mais qui n'est pas continue en $(0,0)$.
2. Explique pourquoi ta fonction n'est pas différentiable en $(0,0)$, et vérifie que $\partial_1 f$ n'est pas continue en $(0,0)$. Pourquoi ce dernier point était-il prévisible ?

## Indices
1. Une fonction nulle sur les deux axes a des dérivées partielles nulles en $(0,0)$.
2. Essaie $f(x,y) = \frac{xy}{x^2+y^2}$ prolongée par $0$. Hors de l'origine, c'est un quotient de polynômes à dénominateur non nul.
3. Pour la question 2, utilise les implications « $C^1 \Rightarrow$ différentiable $\Rightarrow$ continue ».

## Étape clé
Calculer $\partial_1 f(0,0)$ avec le **taux d'accroissement**, et non avec la formule obtenue hors de l'origine, qui n'a pas de sens en $(0,0)$.

## Corrigé
**1.** Soit $f(x,y) = \dfrac{xy}{x^2+y^2}$ si $(x,y) \neq (0,0)$, $f(0,0) = 0$.

*Hors de l'origine.* L'ouvert $\mathbb{R}^2 \setminus \{(0,0)\}$ contient un voisinage de chaque point $(a,b) \neq (0,0)$, et $f$ y est un quotient de fonctions polynomiales à dénominateur non nul : elle admet des dérivées partielles, par exemple
$$
\partial_1 f(x,y) = \frac{y(x^2+y^2) - xy \cdot 2x}{(x^2+y^2)^2} = \frac{y(y^2-x^2)}{(x^2+y^2)^2}.
$$
*En l'origine.* $f(t,0) = 0$ pour tout $t$, donc $\dfrac{f(t,0) - f(0,0)}{t} = 0 \to 0$ : $\partial_1 f(0,0) = 0$. De même $\partial_2 f(0,0) = 0$.

*Non-continuité.* $f(\frac1n,\frac1n) = \frac12$ pour $n \geq 1$, alors que $(\frac1n,\frac1n) \to (0,0)$ et $f(0,0) = 0$.

**2.** Une fonction différentiable en un point y est continue ; $f$ ne l'est pas en $(0,0)$, donc n'y est pas différentiable.

Pour $y \neq 0$, $\partial_1 f(0,y) = \dfrac{y \cdot y^2}{y^4} = \dfrac1y$, qui n'est pas bornée quand $y \to 0$ : $\partial_1 f$ n'a pas de limite en $(0,0)$, donc n'y est pas continue.

C'était prévisible : si $\partial_1 f$ et $\partial_2 f$ étaient continues sur un voisinage ouvert de $(0,0)$, $f$ serait $C^1$ sur ce voisinage, donc différentiable, donc continue en $(0,0)$.

## Erreurs fréquentes
- Calculer $\partial_1 f(0,0)$ en remplaçant $x$ et $y$ par $0$ dans la formule de $\partial_1 f(x,y)$ : elle n'est valable que hors de l'origine.
- Oublier de traiter les points autres que l'origine, alors que l'énoncé demande des dérivées partielles en tout point.
- Croire que l'existence des dérivées partielles, comme la dérivabilité en une variable, entraîne la continuité.
