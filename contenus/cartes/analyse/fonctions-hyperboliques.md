---
notions: [fonctions-hyperboliques]
origine: lemme
relecture: a-relire
---

## Définitions de $\operatorname{ch}$, $\operatorname{sh}$, $\operatorname{th}$ {#definitions}
$\operatorname{ch} x = \frac{e^x + e^{-x}}{2}$, $\operatorname{sh} x = \frac{e^x - e^{-x}}{2}$, $\operatorname{th} = \frac{\operatorname{sh}}{\operatorname{ch}}$.

## Relation fondamentale {#relation}
$\operatorname{ch}^2 x - \operatorname{sh}^2 x = 1$ : le point $(\operatorname{ch} t, \operatorname{sh} t)$ décrit une branche d'hyperbole.

## Dérivées de $\operatorname{ch}$, $\operatorname{sh}$, $\operatorname{th}$ {#derivees}
$\operatorname{ch}' = \operatorname{sh}$, $\operatorname{sh}' = \operatorname{ch}$, $\operatorname{th}' = 1 - \operatorname{th}^2 = \frac{1}{\operatorname{ch}^2}$.

## Formule d'addition pour $\operatorname{ch}$ {#addition}
$\operatorname{ch}(a+b) = \operatorname{ch} a \operatorname{ch} b + \operatorname{sh} a \operatorname{sh} b$ (signe $+$, contrairement à $\cos$).

## Expression de $\operatorname{argsh}$ et sa dérivée {#argsh}
$\operatorname{argsh} y = \ln\left(y + \sqrt{y^2+1}\right)$ ; $\operatorname{argsh}'(y) = \frac{1}{\sqrt{1+y^2}}$.

## Domaine de $\operatorname{argch}$ ; que vaut $\operatorname{argch}(\operatorname{ch} x)$ ? {#argch}
$\operatorname{argch} : [1, +\infty[ \to [0, +\infty[$, réciproque de la restriction de $\operatorname{ch}$ à $[0, +\infty[$ ; $\operatorname{argch}(\operatorname{ch} x) = |x|$.

## Solutions réelles de $y'' = y$ {#edo}
$\lambda\operatorname{ch} x + \mu\operatorname{sh} x$, ou $\alpha e^x + \beta e^{-x}$.

## Réflexe de contrôle d'une formule hyperbolique {#controle}
La tester en $x = 0$ ($\operatorname{ch} 0 = 1$, $\operatorname{sh} 0 = 0$) ou revenir aux exponentielles.
