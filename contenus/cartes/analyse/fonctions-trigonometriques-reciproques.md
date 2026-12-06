---
notions: [fonctions-trigonometriques-reciproques]
origine: lemme
relecture: a-relire
---

## Ensembles de départ et d'arrivée de $\arcsin$, $\arccos$, $\arctan$ {#domaines}
$\arcsin : [-1,1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ ; $\arccos : [-1,1] \to [0, \pi]$ ; $\arctan : \mathbb{R} \to \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$.

## Pour quels $x$ a-t-on $\arcsin(\sin x) = x$ ? {#arcsin-sin}
Seulement pour $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. En revanche $\sin(\arcsin y) = y$ pour tout $y \in [-1, 1]$.

## Dérivées de $\arcsin$, $\arccos$, $\arctan$ {#derivees}
$\frac{1}{\sqrt{1-y^2}}$ et $-\frac{1}{\sqrt{1-y^2}}$ sur $]-1,1[$ (pas en $\pm1$) ; $\frac{1}{1+y^2}$ sur $\mathbb{R}$.

## Pourquoi $\cos(\arcsin y) = \sqrt{1-y^2}$ et pas $\pm$ ? {#cos-arcsin}
$\arcsin y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, où $\cos \geq 0$.

## $\arcsin y + \arccos y$ {#somme}
$\frac{\pi}{2}$ pour tout $y \in [-1, 1]$ (dérivée nulle sur $]-1,1[$, valeur en $0$, continuité).

## $\arctan x + \arctan\frac1x$ pour $x \neq 0$ {#arctan-inverse}
$\frac{\pi}{2}$ si $x > 0$, $-\frac{\pi}{2}$ si $x < 0$ : dérivée nulle sur $\mathbb{R}^*$, qui n'est pas un intervalle.

## Une primitive de $\frac{1}{a^2 + x^2}$ ($a > 0$) {#primitive}
$\frac1a\arctan\frac xa$.

## Condition de la formule $\arctan a + \arctan b = \arctan\frac{a+b}{1-ab}$ {#addition}
$ab < 1$. Contre-exemple : $a = b = 2$ (somme $> \frac{\pi}{2}$, membre de droite négatif).
