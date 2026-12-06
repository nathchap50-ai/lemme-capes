---
notions: [operations-derivees]
origine: lemme
relecture: a-relire
---

## Dérivée d'un produit $uv$ {#produit}
$(uv)' = u'v + uv'$, si $u$ et $v$ sont dérivables.

## Dérivée d'un quotient $\frac{u}{v}$ {#quotient}
$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, là où $u$, $v$ sont dérivables et $v \neq 0$.

## Dérivée d'une composée $u \circ v$ en $a$ : énoncé complet {#composee}
Si $v$ est dérivable en $a$ et $u$ dérivable en $v(a)$, alors $(u \circ v)'(a) = v'(a)\, u'\big(v(a)\big)$.

## Dérivées de $e^u$, $\ln u$, $\sqrt{u}$, $u^n$ {#usuelles}
$u'e^u$ ; $\frac{u'}{u}$ (où $u > 0$) ; $\frac{u'}{2\sqrt u}$ (où $u > 0$) ; $n u' u^{n-1}$ ($n \in \mathbb{N}^*$).

## Dérivée de $x \mapsto 2^x$ {#exponentielle-base-a}
$2^x = e^{x \ln 2}$, donc sa dérivée est $(\ln 2)\, 2^x$. Pas $x\,2^{x-1}$.

## Dérivée d'une fonction paire {#parite}
Si $f$ est dérivable et paire, $f'$ est impaire : dériver $f(-x) = f(x)$ donne $-f'(-x) = f'(x)$.

## Pourquoi la preuve naïve de la dérivée d'une composée est-elle incomplète ? {#preuve-naive}
Elle divise par $v(x) - v(a)$, qui peut s'annuler pour des $x$ arbitrairement proches de $a$ (ex. $v(x) = x^2 \sin\frac1x$). On la répare avec $\varphi(y) = \frac{u(y) - u(b)}{y - b}$ prolongée par $u'(b)$ en $b$.

## Une composée peut-elle être dérivable si $u$ ne l'est pas en $v(a)$ ? {#hypothese-suffisante}
Oui : $\sqrt{x^4} = x^2$ est dérivable en $0$, alors que $\sqrt{\cdot}$ ne l'est pas en $0$. L'hypothèse est suffisante, pas nécessaire.
