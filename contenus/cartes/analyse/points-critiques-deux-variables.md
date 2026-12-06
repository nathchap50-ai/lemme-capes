---
notions: [points-critiques-deux-variables]
profils: [capes-ext-bac3-2027]
origine: lemme
relecture: a-relire
---

## Énonce la condition nécessaire d'extremum local pour $f$ de deux variables {#cn}
Si $f : U \to \mathbb{R}$, $U$ **ouvert**, est différentiable en $a \in U$ et admet un extremum local en $a$, alors $\nabla f(a) = 0$.

## Que valent $r$, $s$, $t$ en un point $a$ ? {#monge}
$r = \frac{\partial^2 f}{\partial x^2}(a)$, $s = \frac{\partial^2 f}{\partial x \partial y}(a)$, $t = \frac{\partial^2 f}{\partial y^2}(a)$ ; la hessienne est $\begin{pmatrix} r & s \\ s & t\end{pmatrix}$, de déterminant $rt - s^2$.

## Énonce la condition suffisante d'ordre 2 avec ses hypothèses {#cs}
$f$ de classe $C^2$ sur un ouvert $U$, $a \in U$ point critique. Si $rt - s^2 > 0$ : minimum local strict si $r > 0$, maximum local strict si $r < 0$. Si $rt - s^2 < 0$ : pas d'extremum (col). Si $rt - s^2 = 0$ : on ne peut pas conclure.

## Un point critique sans extremum {#col}
$f(x,y) = x^2 - y^2$ en $(0,0)$ : $f(x,0) = x^2 > 0$ et $f(0,y) = -y^2 < 0$ ; $rt - s^2 = -4 < 0$.

## Le cas $rt - s^2 = 0$ : deux exemples qui se contredisent {#douteux}
En $(0,0)$, $x^2 + y^4$ (minimum strict) et $x^2 - y^4$ (pas d'extremum) ont la même hessienne $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$.

## Pourquoi $rt - s^2 > 0$ ne suffit-il pas à conclure au minimum ? {#signe-r}
Il faut le signe de $r$ : $-x^2 - y^2$ a $rt - s^2 = 4 > 0$ en $(0,0)$ et y admet un maximum.

## Énonce la formule de Taylor-Young à l'ordre 2 en deux variables {#taylor-2}
Pour $f$ de classe $C^2$ sur un ouvert contenant $a$ : $f(a + (h,k)) = f(a) + h\,\partial_1 f(a) + k\,\partial_2 f(a) + \frac12(rh^2 + 2shk + tk^2) + o(h^2+k^2)$.

## Énonce le théorème de Schwarz {#schwarz}
Si $f$ est de classe $C^2$ sur un ouvert $U$, alors $\frac{\partial^2 f}{\partial x \partial y} = \frac{\partial^2 f}{\partial y \partial x}$ sur $U$.

## Méthode : extremums globaux d'une fonction continue sur un fermé borné $K$ {#methode-globale}
Ils existent. On compare les valeurs aux points critiques intérieurs, aux points intérieurs où $f$ n'est pas différentiable, et le maximum et le minimum de $f$ sur le bord (souvent paramétré, par exemple $(\cos\theta,\sin\theta)$ pour le disque unité).
