---
id: primitives-fractions-rationnelles
titre: "Primitives de fractions rationnelles"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[changement-de-variable]]", "[[decomposition-elements-simples]]", "[[fonctions-trigonometriques-reciproques]]"]
ouvre_sur: []
voir_aussi: ["[[primitives-usuelles]]", "[[integration-par-parties]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $F = \dfrac{P}{Q}$ une fraction rationnelle à coefficients réels, écrite sous forme irréductible, et $I$ un intervalle de $\mathbb{R}$ qui **ne contient aucun pôle** de $F$ (aucune racine réelle de $Q$). La fonction $x \mapsto F(x)$ est continue sur $I$, donc admet des primitives sur $I$ ([[theoreme-fondamental-analyse]]).

**Théorème.** Ces primitives s'expriment à l'aide de fonctions rationnelles, de $\ln$ et de $\arctan$. On les obtient en trois temps.

1. **Partie entière.** Si $\deg P \geq \deg Q$, la division euclidienne $P = BQ + R$ avec $\deg R < \deg Q$ donne $F = B + \frac{R}{Q}$, où $B$ est un polynôme.
2. **Décomposition en éléments simples dans $\mathbb{R}(X)$** ([[decomposition-elements-simples]]) : $\frac{R}{Q}$ est une somme de termes $\dfrac{a}{(x-\alpha)^k}$ ($\alpha$ pôle réel) et $\dfrac{bx+c}{(x^2+px+q)^k}$ avec $p^2 - 4q < 0$.
3. **Primitives des éléments simples**, sur tout intervalle où elles sont définies :

| Élément simple | Une primitive |
|---|---|
| $\dfrac{1}{x-\alpha}$ | $\ln\lvert x-\alpha\rvert$ |
| $\dfrac{1}{(x-\alpha)^k}$, $k \geq 2$ | $-\dfrac{1}{(k-1)(x-\alpha)^{k-1}}$ |
| $\dfrac{1}{(x-u)^2+\beta^2}$, $\beta > 0$ | $\dfrac{1}{\beta}\arctan\dfrac{x-u}{\beta}$ |
| $\dfrac{2x+p}{x^2+px+q}$, $p^2-4q<0$ | $\ln(x^2+px+q)$ |

Pour $\dfrac{bx+c}{x^2+px+q}$, on écrit $bx + c = \frac{b}{2}(2x+p) + \left(c - \frac{bp}{2}\right)$, puis la forme canonique $x^2+px+q = \left(x+\frac{p}{2}\right)^2 + \beta^2$ avec $\beta = \sqrt{q - \frac{p^2}{4}}$.

Pour les puissances $k \geq 2$ d'un trinôme irréductible, le changement de variable $t = \frac{x-u}{\beta}$ ramène à $J_k = \displaystyle\int \frac{\mathrm{d}t}{(1+t^2)^k}$, et une intégration par parties donne, pour $n \geq 1$,

$$
J_{n+1}(t) = \frac{t}{2n(1+t^2)^n} + \frac{2n-1}{2n}\,J_n(t).
$$

## Hypothèses à vérifier

- **$I$ ne contient aucun pôle.** Sans cela, la formule $\int_a^b F = G(b) - G(a)$ n'a pas de sens. Le calcul formel $\int_{-1}^{1}\frac{\mathrm{d}x}{x^2} = \left[-\frac1x\right]_{-1}^{1} = -2$ donne un nombre négatif pour une fonction positive : $\frac{1}{x^2}$ n'est pas continue sur $[-1,1]$ (et l'intégrale généralisée diverge, voir [[integrales-generalisees]]).
- **La valeur absolue dans $\ln\lvert x - \alpha\rvert$.** Sur $]-\infty, \alpha[$, $\ln(x-\alpha)$ n'est pas défini ; $\ln(\alpha - x)$ est une primitive de $\frac{1}{x-\alpha}$, car sa dérivée est $\frac{-1}{\alpha-x}$.
- **Degré du numérateur.** La décomposition en éléments simples suppose $\deg R < \deg Q$ : oublier la partie entière fausse tout. Pour $\frac{x^3}{x^2+1}$, on écrit d'abord $x^3 = x(x^2+1) - x$, donc $\frac{x^3}{x^2+1} = x - \frac{x}{x^2+1}$, de primitive $\frac{x^2}{2} - \frac12\ln(x^2+1)$.
- **Trinôme irréductible ($\Delta < 0$).** Le passage à $\arctan$ suppose que le trinôme n'a pas de racine réelle. $\frac{1}{x^2-1}$ se décompose en $\frac12\left(\frac{1}{x-1} - \frac{1}{x+1}\right)$ et se primitive avec des logarithmes, sur chacun des intervalles $]-\infty,-1[$, $]-1,1[$, $]1,+\infty[$ séparément.
- **Le coefficient $\frac1\beta$.** La dérivée de $x \mapsto \arctan\frac{x}{\beta}$ est $\frac{1/\beta}{1 + x^2/\beta^2} = \frac{\beta}{x^2+\beta^2}$ : une primitive de $\frac{1}{x^2+4}$ est $\frac12\arctan\frac{x}{2}$, pas $\arctan\frac x2$.

## Démonstration

L'existence de la décomposition est le théorème de [[decomposition-elements-simples]]. Il reste à vérifier les primitives du tableau, par dérivation sur un intervalle sans pôle.

- $(\ln\lvert x - \alpha\rvert)' = \frac{1}{x-\alpha}$ : sur $]\alpha, +\infty[$ c'est la dérivée de $\ln(x-\alpha)$ ; sur $]-\infty, \alpha[$, celle de $\ln(\alpha - x)$ est $\frac{-1}{\alpha-x} = \frac{1}{x-\alpha}$.
- $\left(-\frac{1}{(k-1)(x-\alpha)^{k-1}}\right)' = \frac{k-1}{(k-1)(x-\alpha)^{k}}$ pour $k \geq 2$.
- $\left(\frac1\beta\arctan\frac{x-u}{\beta}\right)' = \frac{1}{\beta^2}\cdot\frac{1}{1+\frac{(x-u)^2}{\beta^2}} = \frac{1}{(x-u)^2+\beta^2}$ ([[fonctions-trigonometriques-reciproques]]).
- $x^2 + px + q > 0$ pour tout $x$ quand $p^2 - 4q < 0$, donc $\ln(x^2+px+q)$ est défini sur $\mathbb{R}$, de dérivée $\frac{2x+p}{x^2+px+q}$.

**Relation de récurrence.** Sur $\mathbb{R}$, on intègre par parties ([[integration-par-parties]]) $J_n(t) = \int_0^t \frac{\mathrm{d}s}{(1+s^2)^n}$ avec $u(s) = (1+s^2)^{-n}$ et $v(s) = s$ :

$$
J_n(t) = \frac{t}{(1+t^2)^n} + 2n\int_0^t \frac{s^2}{(1+s^2)^{n+1}}\,\mathrm{d}s = \frac{t}{(1+t^2)^n} + 2n\bigl(J_n(t) - J_{n+1}(t)\bigr),
$$

en écrivant $s^2 = (1+s^2) - 1$. On isole $J_{n+1}(t)$ pour obtenir la formule de l'énoncé. Le changement de variable affine $t = \frac{x-u}{\beta}$ ([[changement-de-variable]]) ramène $\frac{1}{((x-u)^2+\beta^2)^k}$ à $\frac{1}{\beta^{2k-1}}\cdot\frac{1}{(1+t^2)^k}$ (le facteur $\beta$ vient de $\mathrm{d}x = \beta\,\mathrm{d}t$).

## Exemples et contre-exemples

- **Pôles simples.** $\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2}$, donc $\displaystyle\int_0^1 \frac{\mathrm{d}x}{(x+1)(x+2)} = \Bigl[\ln\frac{x+1}{x+2}\Bigr]_0^1 = \ln\frac23 - \ln\frac12 = \ln\frac43$.
- **Trinôme irréductible.** $x^2 + x + 1 = \left(x + \frac12\right)^2 + \frac34$, donc $\beta = \frac{\sqrt3}{2}$ et une primitive de $\frac{1}{x^2+x+1}$ sur $\mathbb{R}$ est $\frac{2}{\sqrt3}\arctan\frac{2x+1}{\sqrt3}$. On en tire $\displaystyle\int_0^1 \frac{\mathrm{d}x}{x^2+x+1} = \frac{2}{\sqrt3}\left(\frac\pi3 - \frac\pi6\right) = \frac{\pi}{3\sqrt3}$.
- **Numérateur du premier degré.** $\frac{x+3}{x^2+2x+5} = \frac12\cdot\frac{2x+2}{x^2+2x+5} + \frac{2}{(x+1)^2+4}$, de primitive $\frac12\ln(x^2+2x+5) + \arctan\frac{x+1}{2}$ sur $\mathbb{R}$.
- **Carré d'un trinôme.** Avec $n = 1$ dans la récurrence et $J_1(t) = \arctan t$ : $\displaystyle\int_0^1 \frac{\mathrm{d}t}{(1+t^2)^2} = \frac{1}{2\cdot 2} + \frac12\cdot\frac\pi4 = \frac14 + \frac\pi8$.
- **Contre-exemple.** $\displaystyle\int_0^2 \frac{\mathrm{d}x}{x^2-4x+3}$ n'est pas l'intégrale d'une fonction continue sur un segment : $x^2 - 4x + 3 = (x-1)(x-3)$ s'annule en $1 \in [0,2]$. Le calcul formel avec $\frac12\ln\left\lvert\frac{x-3}{x-1}\right\rvert$ donne $-\frac{\ln 3}{2}$, valeur sans signification.

## Erreurs classiques

- **Prendre $\ln(Q(x))$ comme primitive de $\frac{1}{Q(x)}$.** La règle $\frac{u'}{u}$ exige que le numérateur soit la dérivée du dénominateur.
- **Oublier la valeur absolue** ou intégrer à travers un pôle.
- **Se tromper de coefficient devant $\arctan$** : $\frac{1}{\beta}$, et non $1$ ou $\beta$.
- **Ne pas vérifier la décomposition.** Un test en une ou deux valeurs de $x$, ou la dérivation de la primitive obtenue, détecte la plupart des erreurs. Le rapport du jury bac+3 2026 relève une bonne maîtrise de la décomposition en éléments simples (exercice 2 de la première épreuve), et précise qu'écrire explicitement que $\frac{u'}{u}$ s'intègre en $\ln\lvert u\rvert$ a été valorisé.
- **Décomposer sans réduire.** Si $P$ et $Q$ ont une racine commune, simplifier d'abord ; sinon on croit voir un pôle qui n'en est pas un.

## À l'oral

- La notion est **hors programme du lycée** (l'arc tangente et la décomposition en éléments simples relèvent du supérieur). Au lycée, on rencontre seulement des cas guidés : la forme $\frac{u'}{u}$ en terminale, ou une décomposition donnée par l'énoncé (« déterminer $a$ et $b$ tels que… »).
- **Leçons 36 (primitives, équations différentielles), 37 (intégrales, primitives) et 38 (calculs d'intégrales)** : un exemple guidé de décomposition $\frac{1}{x(x+1)} = \frac1x - \frac1{x+1}$ illustre la linéarité et prépare les sommes télescopiques. Le professeur doit savoir justifier l'intervalle de validité de chaque primitive.
- **Oral 1 bac+3** : si la notion est mise en jeu, sois prête à énoncer la décomposition dans $\mathbb{R}(X)$, à traiter un trinôme irréductible par la forme canonique et à établir la récurrence sur $J_n$.

## Pour aller plus loin

Les fractions rationnelles en $\cos x$ et $\sin x$ se ramènent à des fractions rationnelles par le changement de variable $t = \tan\frac{x}{2}$ (sur un intervalle où il est licite), avec $\cos x = \frac{1-t^2}{1+t^2}$, $\sin x = \frac{2t}{1+t^2}$ et $\mathrm{d}x = \frac{2\,\mathrm{d}t}{1+t^2}$.
