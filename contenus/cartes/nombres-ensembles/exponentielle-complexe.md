---
notions: [exponentielle-complexe]
origine: lemme
relecture: a-relire
---

## Définir $e^{i\theta}$ puis $e^z$ pour $z = x + iy$ {#definition}
$e^{i\theta} = \cos\theta + i\sin\theta$ pour $\theta$ réel ; $e^{x + iy} = e^x(\cos y + i\sin y)$ pour $x, y$ réels.

## Quand a-t-on $e^{i\theta} = e^{i\theta'}$ ? {#egalite}
Si et seulement si $\theta \equiv \theta' \pmod{2\pi}$, c'est-à-dire $\theta - \theta' \in 2\pi\mathbb{Z}$. Plus généralement $e^z = 1 \iff z \in 2i\pi\mathbb{Z}$.

## Formules d'Euler {#euler}
$\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.

## Formule de Moivre {#moivre}
Pour $n \in \mathbb{Z}$ et $\theta$ réel : $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$, soit $(e^{i\theta})^n = e^{in\theta}$.

## Module et conjugué de $e^{i\theta}$, module de $e^z$ {#module}
$|e^{i\theta}| = 1$, $\overline{e^{i\theta}} = e^{-i\theta} = \frac{1}{e^{i\theta}}$. Pour $z$ complexe, $|e^z| = e^{\mathrm{Re}(z)}$, qui ne vaut pas $1$ en général.

## Peut-on écrire $(e^{i\theta})^x = e^{ix\theta}$ pour $x$ réel quelconque ? {#puissance}
Non, seulement pour $x$ entier : $(e^{2i\pi})^{1/2}$ « vaudrait » $1^{1/2}$ et $e^{i\pi} = -1$.
