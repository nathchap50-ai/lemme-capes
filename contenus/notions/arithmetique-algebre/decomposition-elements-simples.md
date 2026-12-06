---
id: decomposition-elements-simples
titre: "Décomposition en éléments simples"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[factorisation-r-c]]"]
ouvre_sur: ["[[primitives-fractions-rationnelles]]"]
voir_aussi: ["[[primitives-usuelles]]", "[[arithmetique-polynomes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Une **fraction rationnelle** à coefficients dans $\mathbb{K}$ ($\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$) est un quotient $F = A/B$ avec $A, B \in \mathbb{K}[X]$, $B \neq 0$ ; on la suppose écrite sous forme **irréductible** ($A$ et $B$ premiers entre eux). Les racines de $B$ sont les **pôles** de $F$.

**Partie entière.** La division euclidienne $A = BE + R$ donne $F = E + R/B$ avec $\deg R < \deg B$ ; $E$ est la partie entière ($E = 0$ si $\deg A < \deg B$).

**Dans $\mathbb{C}(X)$.** Si $B = \lambda \prod_{i=1}^{k} (X - a_i)^{m_i}$ avec les $a_i$ distincts, il existe des constantes uniques $c_{i,j} \in \mathbb{C}$ telles que
$$
F = E + \sum_{i=1}^{k} \sum_{j=1}^{m_i} \frac{c_{i,j}}{(X - a_i)^j}.
$$

**Dans $\mathbb{R}(X)$.** Si $B = \lambda \prod (X - a_i)^{m_i} \prod (X^2 + p_\ell X + q_\ell)^{n_\ell}$ avec $p_\ell^2 - 4q_\ell < 0$ ([[factorisation-r-c]]), alors $F$ s'écrit de façon unique comme $E$ plus une somme de termes $\dfrac{c}{(X - a_i)^j}$ ($1 \leq j \leq m_i$) et $\dfrac{\alpha X + \beta}{(X^2 + p_\ell X + q_\ell)^j}$ ($1 \leq j \leq n_\ell$), avec des coefficients réels.

## Calcul des coefficients

- **Pôle simple** $a$ : si $B = (X - a)Q$ avec $Q(a) \neq 0$, le coefficient de $\frac{1}{X - a}$ vaut $\dfrac{A(a)}{Q(a)}$, ou encore $\dfrac{A(a)}{B'(a)}$.
- **Pôle multiple** : le coefficient du terme de plus haut degré s'obtient de même ; les autres par évaluation en des points, par limite de $xF(x)$ en $+\infty$ ou par parité.

## Exemples et contre-exemples

- $\dfrac{1}{X^2 - 1} = \dfrac{1/2}{X - 1} - \dfrac{1/2}{X + 1}$.
- $\dfrac{X}{(X - 1)^2} = \dfrac{1}{X - 1} + \dfrac{1}{(X - 1)^2}$ (car $X = (X - 1) + 1$). Oublier le terme en $\frac{1}{X - 1}$ donnerait une égalité fausse.
- $\dfrac{1}{X(X^2 + 1)} = \dfrac{1}{X} - \dfrac{X}{X^2 + 1}$ dans $\mathbb{R}(X)$ : le numérateur au-dessus d'un facteur de degré $2$ est de degré au plus $1$.

## Erreurs classiques

- Oublier la partie entière quand $\deg A \geq \deg B$.
- Pour un pôle d'ordre $m$, n'écrire que le terme $\frac{c}{(X - a)^m}$.
- Mettre une constante seule au-dessus d'un trinôme irréductible.
- Décomposer sans avoir simplifié la fraction.

## À l'oral

Bac+3 et bac+5 : outil de calcul pour les [[primitives-fractions-rationnelles]] (leçons 36 à 38), les sommes télescopiques ($\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$) et les séries.
