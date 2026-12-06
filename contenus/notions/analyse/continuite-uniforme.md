---
id: continuite-uniforme
titre: "Continuité uniforme et théorème de Heine"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[bornes-atteintes]]"]
ouvre_sur: []
voir_aussi: ["[[continuite]]", "[[integrale-segment]]", "[[sommes-de-riemann]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un intervalle de $\mathbb{R}$ et $f : I \to \mathbb{R}$. On dit que $f$ est **uniformément continue** sur $I$ si
$$
\forall \varepsilon > 0, \ \exists \eta > 0, \ \forall (x,y) \in I^2, \quad |x - y| \leq \eta \Rightarrow |f(x) - f(y)| \leq \varepsilon.
$$
Comparer avec la continuité sur $I$ :
$$
\forall x \in I, \ \forall \varepsilon > 0, \ \exists \eta > 0, \ \forall y \in I, \quad |x - y| \leq \eta \Rightarrow |f(x) - f(y)| \leq \varepsilon.
$$
Toute la différence est dans l'ordre des quantificateurs : pour la continuité, $\eta$ peut dépendre de $x$ ; pour la continuité uniforme, un même $\eta$ convient pour tous les points. Une fonction uniformément continue est continue.

**Caractérisation séquentielle.** $f$ n'est **pas** uniformément continue sur $I$ si et seulement s'il existe $\varepsilon_0 > 0$ et deux suites $(x_n)$, $(y_n)$ d'éléments de $I$ telles que $x_n - y_n \to 0$ et $|f(x_n) - f(y_n)| \geq \varepsilon_0$ pour tout $n$.

**Fonctions lipschitziennes.** Si $|f(x) - f(y)| \leq k|x - y|$ pour tous $x, y \in I$, alors $f$ est uniformément continue ($\eta = \varepsilon / k$ si $k > 0$). C'est le cas d'une fonction dérivable de dérivée bornée par $k$, par l'inégalité des [[accroissements-finis]].

## Énoncé

**Théorème de Heine.** Soient $a < b$ deux réels. Toute fonction continue sur le segment $[a,b]$ est uniformément continue sur $[a,b]$.

## Hypothèses à vérifier

- **Segment fermé.** $x \mapsto \frac1x$ est continue sur $]0,1]$ mais pas uniformément continue : avec $x_n = \frac1n$, $y_n = \frac{1}{n+1}$, on a $x_n - y_n = \frac{1}{n(n+1)} \to 0$ et $f(y_n) - f(x_n) = 1$.
- **Segment borné.** $x \mapsto x^2$ n'est pas uniformément continue sur $\mathbb{R}$ : avec $x_n = n + \frac1n$, $y_n = n$, $x_n - y_n \to 0$ et $x_n^2 - y_n^2 = 2 + \frac{1}{n^2} \geq 2$.
- **Être bornée ne suffit pas.** $x \mapsto \sin\frac1x$ sur $]0,1]$ est continue et bornée : avec $x_n = \frac{1}{2n\pi + \pi/2}$ et $y_n = \frac{1}{2n\pi}$, $x_n - y_n \to 0$ et $|f(x_n) - f(y_n)| = 1$. De même, $x \mapsto \sin(x^2)$ sur $\mathbb{R}$, avec $x_n = \sqrt{n\pi + \pi/2}$ et $y_n = \sqrt{n\pi}$ : $x_n - y_n = \frac{\pi/2}{x_n + y_n} \to 0$ et $|\sin x_n^2 - \sin y_n^2| = 1$.
- **Uniformément continue n'entraîne pas lipschitzienne.** $\sqrt{\cdot}$ est uniformément continue sur $[0,+\infty[$ (car $|\sqrt x - \sqrt y| \leq \sqrt{|x-y|}$) mais pas lipschitzienne : $\frac{\sqrt x - \sqrt 0}{x - 0} = \frac{1}{\sqrt x} \to +\infty$ quand $x \to 0^+$.

## Démonstration

Par l'absurde, supposons $f$ continue sur $[a,b]$ mais pas uniformément continue. Il existe $\varepsilon_0 > 0$ tel que, pour tout $n \geq 1$, en prenant $\eta = \frac1n$, on trouve $x_n, y_n \in [a,b]$ avec
$$
|x_n - y_n| \leq \frac1n \quad \text{et} \quad |f(x_n) - f(y_n)| > \varepsilon_0.
$$
La suite $(x_n)$ est bornée : par le théorème de Bolzano-Weierstrass ([[suites-extraites]]), elle admet une suite extraite $(x_{\varphi(n)})$ qui converge vers un réel $\ell$, et $\ell \in [a,b]$ car $[a,b]$ est fermé. Comme $|x_{\varphi(n)} - y_{\varphi(n)}| \leq \frac{1}{\varphi(n)} \leq \frac1n$, on a aussi $y_{\varphi(n)} \to \ell$. Par continuité de $f$ en $\ell$, $f(x_{\varphi(n)}) - f(y_{\varphi(n)}) \to f(\ell) - f(\ell) = 0$, ce qui contredit $|f(x_{\varphi(n)}) - f(y_{\varphi(n)})| > \varepsilon_0$.

La structure est la même que pour le théorème des [[bornes-atteintes]] : extraction, puis limite dans le segment grâce à la fermeture.

## Exemples et contre-exemples

- **Racine carrée.** Pour $0 \leq y \leq x$ : $\left(\sqrt y + \sqrt{x-y}\right)^2 = x + 2\sqrt{y(x-y)} \geq x$, donc $\sqrt x - \sqrt y \leq \sqrt{x - y}$. Avec $\eta = \varepsilon^2$, $|x - y| \leq \eta \Rightarrow |\sqrt x - \sqrt y| \leq \varepsilon$.
- **Sinus, cosinus, arc tangente** sont $1$-lipschitziennes sur $\mathbb{R}$ (dérivées bornées par $1$), donc uniformément continues.
- **$x \mapsto x^2$** est uniformément continue sur tout segment (Heine), mais pas sur $\mathbb{R}$.
- **$x \mapsto \frac1x$** est uniformément continue sur $[1,+\infty[$ (dérivée bornée par $1$), mais pas sur $]0,1]$.
- **Une fonction continue sur $[0,+\infty[$ qui a une limite finie en $+\infty$** est uniformément continue (Heine sur un segment $[0,A]$, puis le critère de Cauchy de la limite au-delà de $A$).

## Erreurs classiques

- Écrire la définition avec les quantificateurs dans le désordre, ce qui redonne la continuité simple, ou placer « $\exists \eta$ » avant « $\forall \varepsilon$ », ce qui force $f$ à être constante.
- Croire que continue et bornée suffit ($\sin\frac1x$, $\sin(x^2)$).
- Prouver Heine en prenant « $\eta = \min_x \eta_x$ » : un minimum sur une infinité de points peut ne pas exister, ou valoir $0$.
- Confondre uniformément continue et lipschitzienne.
- Pour montrer qu'une fonction n'est pas uniformément continue, se contenter de $x_n - y_n \to 0$ et $f(x_n) - f(y_n) \not\to 0$ sans exhiber un $\varepsilon_0$ (ou une sous-suite qui reste loin de $0$).

## À l'oral

La notion est **hors programme du lycée** et propre au programme bac+3.

**Bac+3 (oral 1).** Attendus : définition avec les quantificateurs dans le bon ordre et comparaison avec la continuité, caractérisation séquentielle, théorème de Heine avec démonstration, exemples ($\sqrt{\cdot}$, lipschitziennes) et contre-exemples ($x^2$ sur $\mathbb{R}$, $\frac1x$ et $\sin\frac1x$ sur $]0,1]$).

**Recul utile.** Le théorème de Heine est l'argument qui montre qu'une fonction continue sur un segment est limite uniforme de fonctions en escalier, donc intégrable ([[integrale-segment]]), et que les [[sommes-de-riemann]] convergent. Il éclaire la méthode des rectangles (leçon 38 du bac+5) : pour une fonction $k$-lipschitzienne, l'erreur est majorée par $\frac{k(b-a)^2}{2n}$.

## Pour aller plus loin

Une fonction uniformément continue sur $]a,b]$ se prolonge par continuité en $a$ (elle transforme les suites de Cauchy en suites de Cauchy). Le théorème de Heine vaut pour toute fonction continue sur un compact d'un espace métrique.
