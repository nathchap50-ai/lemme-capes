---
notions: [edo-variables-separables]
origine: lemme
relecture: a-relire
---

## Forme d'une équation à variables séparables {#forme}
$y' = f(x)\,g(y)$, avec $f$ continue sur un intervalle $I$ et $g$ continue sur un intervalle $J$.

## Première étape de la résolution {#constantes}
Chercher les solutions constantes : pour chaque $c$ tel que $g(c) = 0$, la fonction constante $c$ est solution.

## Principe de la séparation {#separation}
Sur un intervalle $J'$ où $g$ ne s'annule pas, avec $G$ primitive de $\frac1g$ et $F$ primitive de $f$ : $y$ est solution à valeurs dans $J'$ si et seulement si $G(y(x)) = F(x) + C$. Preuve : $(G\circ y)' = \frac{y'}{g(y)}$.

## Pourquoi $G$ est-elle inversible ? {#g-inversible}
$G' = \frac1g$ est continue et ne s'annule pas sur l'intervalle $J'$, donc garde un signe constant (valeurs intermédiaires) : $G$ est strictement monotone et continue, donc bijective de $J'$ sur $G(J')$.

## Solution de $y' = y^2$, $y(0) = 1$ {#explosion}
$y(x) = \frac{1}{1-x}$ sur $]-\infty,1[$. Elle tend vers $+\infty$ en $1^-$ : la solution n'est pas définie sur $\mathbb{R}$, bien que l'équation le soit.

## Solution de $y' = 1 + y^2$, $y(0) = 0$ {#tangente}
$y = \tan$ sur $\left]-\frac\pi2,\frac\pi2\right[$ (car $\arctan y = x$).

## Un exemple de non-unicité {#non-unicite}
$y' = 2\sqrt{\lvert y\rvert}$, $y(0) = 0$ : la fonction nulle et la fonction égale à $0$ pour $x \leq 0$ et à $x^2$ pour $x \geq 0$. La fonction $g : y \mapsto 2\sqrt{\lvert y\rvert}$ n'est pas dérivable en $0$.

## Quand peut-on affirmer qu'une solution non constante ne s'annule jamais (pour $y' = a(x)\,y^2$, par exemple) ? {#unicite}
Quand $g$ est de classe $C^1$ : par le théorème de Cauchy-Lipschitz (admis), une solution qui vaut un zéro de $g$ en un point est constante.
