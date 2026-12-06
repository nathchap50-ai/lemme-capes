---
id: integrales-generalisees-positives
titre: "Intégrales généralisées de fonctions positives"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrales-generalisees]]", "[[relations-comparaison]]"]
ouvre_sur: ["[[integrales-absolument-convergentes]]"]
voir_aussi: ["[[series-termes-positifs]]", "[[comparaison-serie-integrale]]", "[[equivalents-usuels]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $-\infty < a < b \leq +\infty$ et $f, g$ deux fonctions **continues et positives** sur $[a,b[$. (Énoncés analogues sur $]a,b]$.)

**Théorème 1 (majoration).** $\int_a^b f$ converge si et seulement si la fonction $F : x \mapsto \int_a^x f(t)\,\mathrm{d}t$ est majorée sur $[a,b[$. Dans ce cas, $\int_a^b f = \sup\limits_{x\in[a,b[} F(x)$.

**Théorème 2 (comparaison).** Si $0 \leq f \leq g$ sur $[a,b[$ :

- si $\int_a^b g$ converge, alors $\int_a^b f$ converge et $\int_a^b f \leq \int_a^b g$ ;
- si $\int_a^b f$ diverge, alors $\int_a^b g$ diverge.

**Théorème 3 (domination, équivalence).** Avec $f, g$ positives sur $[a,b[$ :

- si $f(t) = O(g(t))$ quand $t \to b$ (en particulier si $f = o(g)$) et si $\int_a^b g$ converge, alors $\int_a^b f$ converge ;
- si $f(t) \sim g(t)$ quand $t \to b$, les intégrales $\int_a^b f$ et $\int_a^b g$ sont **de même nature**.

Pour l'équivalence, il suffit que $g$ soit positive au voisinage de $b$ : $f$ l'est alors aussi.

**Comparaison aux intégrales de Riemann** ([[integrales-generalisees]]). En pratique, on compare à $\frac{1}{t^\alpha}$ : convergence en $+\infty$ si et seulement si $\alpha > 1$, en $0$ si et seulement si $\alpha < 1$. Par exemple, si $t^\alpha f(t) \to 0$ en $+\infty$ pour un $\alpha > 1$, alors $\int_a^{+\infty} f$ converge.

## Hypothèses à vérifier

- **Positivité dans la comparaison.** Sur $[1,+\infty[$, $-1 \leq \frac{1}{t^2}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t^2}$ converge, mais $\int_1^{+\infty}(-1)\,\mathrm{d}t$ diverge. La majoration seule ne donne rien sans la minoration par $0$.
- **Positivité pour la majoration.** $\int_0^x \cos t\,\mathrm{d}t = \sin x \leq 1$ est majorée et pourtant $\int_0^{+\infty}\cos t\,\mathrm{d}t$ diverge : sans positivité, $F$ n'est pas croissante.
- **Équivalent pris au bon point.** $\sin t \sim t$ en $0$, pas en $+\infty$. Pour $\int_1^{+\infty}\frac{\sin t}{t^3}\,\mathrm{d}t$, il faut une majoration $\frac{\lvert\sin t\rvert}{t^3} \leq \frac{1}{t^3}$, pas un équivalent.
- **Convergence ne signifie pas $f \to 0$.** Pour $n \geq 2$, on place sur $\left[n - \frac{1}{n^2}, n + \frac{1}{n^2}\right]$ un triangle de hauteur $1$ (et $f = 0$ ailleurs). Ces intervalles sont disjoints, $f$ est continue et positive, l'aire du triangle numéro $n$ vaut $\frac{1}{n^2}$, donc $\int_0^x f \leq \sum_{n\geq 2}\frac{1}{n^2}$ pour tout $x$ : l'intégrale converge (théorème 1). Pourtant $f(n) = 1$ pour tout $n \geq 2$.

## Démonstration

**Théorème 1.** Comme $f \geq 0$, $F$ est croissante sur $[a,b[$ : pour $x \leq y$, $F(y) - F(x) = \int_x^y f \geq 0$. Par le théorème de la limite monotone ([[limite-fonction]]), $F$ admet en $b$ une limite finie si elle est majorée (cette limite est alors $\sup F$), et tend vers $+\infty$ sinon.

**Théorème 2.** Si $\int_a^b g$ converge, la fonction $G : x \mapsto \int_a^x g$ est croissante de limite $\int_a^b g$, donc $G(x) \leq \int_a^b g$. Par croissance de l'intégrale sur $[a,x]$, $F(x) \leq G(x) \leq \int_a^b g$ : $F$ est majorée, on conclut par le théorème 1. La seconde affirmation est la contraposée.

**Théorème 3.** Si $f = O(g)$ en $b$, il existe $M > 0$ et $c \in [a,b[$ tels que $0 \leq f \leq Mg$ sur $[c,b[$ ; $\int_c^b Mg$ converge, donc $\int_c^b f$ aussi (théorème 2), et $\int_a^c f$ est une intégrale sur un segment. Si $f \sim g$, alors $\frac{f(t)}{g(t)} \to 1$ (pour $g$ non nulle au voisinage de $b$), donc il existe $c$ tel que $\frac12 g \leq f \leq \frac32 g$ sur $[c,b[$ : on a $f = O(g)$ et $g = O(f)$ ([[relations-comparaison]]).

## Exemples et contre-exemples

- **Gaussienne.** Pour $t \geq 1$, $t^2 \geq t$ donc $0 < e^{-t^2} \leq e^{-t}$ ; $\int_1^{+\infty} e^{-t}\,\mathrm{d}t$ converge, donc $\int_0^{+\infty} e^{-t^2}\,\mathrm{d}t$ converge. (Sa valeur $\frac{\sqrt\pi}{2}$ ne s'obtient pas par ces méthodes.)
- **Logarithme et puissance.** $t^{3/2}\cdot\frac{\ln t}{t^2} = \frac{\ln t}{\sqrt t} \to 0$, donc $\frac{\ln t}{t^2} = o\left(\frac{1}{t^{3/2}}\right)$ en $+\infty$ : $\int_1^{+\infty}\frac{\ln t}{t^2}\,\mathrm{d}t$ converge. (Elle vaut $1$, par parties.)
- **Équivalent en $0$.** $\frac{1}{\sin t} \sim \frac1t$ en $0^+$ et ces fonctions sont positives sur $]0,1]$ : $\int_0^1 \frac{\mathrm{d}t}{\sin t}$ diverge. En revanche $\frac{\sin t}{t^{3/2}} \sim \frac{1}{\sqrt t}$ : $\int_0^1\frac{\sin t}{t^{3/2}}\,\mathrm{d}t$ converge.
- **Fonction Gamma.** Pour $x \in \mathbb{R}$, $\int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm{d}t$ converge si et seulement si $x > 0$ : en $0$, l'intégrande est équivalent à $t^{x-1} = \frac{1}{t^{1-x}}$ (convergence si et seulement si $1 - x < 1$) ; en $+\infty$, il est négligeable devant $\frac{1}{t^2}$ par croissances comparées.
- **Contre-exemple.** La fonction « triangles » ci-dessus : intégrale convergente, fonction qui ne tend pas vers $0$. En prenant des triangles de hauteur $n$ et de demi-base $\frac{1}{n^3}$, on obtient même une fonction non bornée d'intégrale convergente.

## Erreurs classiques

- **Comparer sans vérifier le signe**, ou appliquer l'équivalence à une fonction qui change de signe au voisinage de la borne. Le rapport du jury bac+3 2026 insiste sur la mention du signe dans tout argument de comparaison (pour les séries, et la règle est la même pour les intégrales).
- **Se tromper de condition de Riemann** : $\alpha > 1$ en $+\infty$, $\alpha < 1$ en $0$.
- **Étudier une seule borne** quand l'intégrale est impropre aux deux.
- **« L'intégrale converge, donc $f$ tend vers $0$ »**, ou « $f \to 0$, donc l'intégrale converge » ($\frac1t$).

## À l'oral

- Notion **hors programme du lycée**. Elle reste utile au professeur pour la **leçon 04 (variables à densité)** : justifier que $\int_0^{+\infty}\lambda t e^{-\lambda t}\,\mathrm{d}t$ converge avant d'en calculer la valeur (espérance de la loi exponentielle), et pour la **leçon 38** (méthodes approchées : une intégrale divergente n'a pas de valeur approchée).
- **Oral 1 bac+3** : énonce le théorème de majoration et sa preuve par la limite monotone, puis la comparaison, en insistant sur le rôle de la positivité (contre-exemple $-1 \leq \frac{1}{t^2}$). Le parallèle avec les séries à termes positifs ([[series-termes-positifs]]) est attendu.

## Pour aller plus loin

Intégrales de Bertrand : $\int_2^{+\infty}\frac{\mathrm{d}t}{t^\alpha(\ln t)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$. La comparaison série-intégrale ([[comparaison-serie-integrale]]) transfère ces résultats aux séries.
