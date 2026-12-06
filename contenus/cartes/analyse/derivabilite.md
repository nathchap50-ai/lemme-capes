---
notions: [derivabilite]
origine: lemme
relecture: a-relire
---

## Définis « $f$ est dérivable en $a$ » {#definition}
Le taux d'accroissement $\dfrac{f(x) - f(a)}{x - a}$ admet une limite **finie** quand $x \to a$, $x \neq a$. Cette limite est $f'(a)$.

## Forme « développement limité » de la dérivabilité {#dl}
$f$ est dérivable en $a$ si et seulement s'il existe $\ell \in \mathbb{R}$ tel que $f(a+h) = f(a) + \ell h + h\,\varepsilon(h)$ avec $\varepsilon(h) \to 0$ quand $h \to 0$. Alors $\ell = f'(a)$.

## Dérivable implique continue : la preuve en une ligne {#continue}
$f(x) - f(a) = \tau_a(x)(x - a) \to f'(a) \times 0 = 0$, ce qui utilise que $f'(a)$ est fini.

## Trois fonctions continues en $0$ et non dérivables en $0$ {#contre-exemples}
$|x|$ (dérivées à gauche et à droite différentes), $\sqrt{x}$ (taux qui tend vers $+\infty$), $x \sin\frac1x$ prolongée par $0$ (taux sans limite).

## $x \mapsto x|x|$ est-elle dérivable en $0$ ? {#x-abs-x}
Oui : $\tau_0(x) = |x| \to 0$, donc $f'(0) = 0$.

## Une fonction dérivable dont la dérivée n'est pas continue {#derivee-discontinue}
$f(x) = x^2 \sin\frac1x$, $f(0) = 0$ : $f'(0) = 0$ par le taux d'accroissement, mais $f'(x) = 2x \sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.

## Si $f'(x)$ n'a pas de limite en $a$, $f$ peut-elle être dérivable en $a$ ? {#limite-derivee}
Oui ($x^2 \sin\frac1x$ en $0$). Il faut revenir au taux d'accroissement.

## Lien entre dérivabilité en $a$ et dérivées à gauche et à droite {#gauche-droite}
Pour $a$ intérieur à $I$ : $f$ est dérivable en $a$ si et seulement si $f'_g(a)$ et $f'_d(a)$ existent et sont égales.
