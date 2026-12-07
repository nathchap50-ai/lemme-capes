---
notions: [bornes-atteintes]
origine: lemme
relecture: a-relire
---

## Énonce le théorème des bornes atteintes {#enonce}
Si $f$ est continue sur un segment $[a,b]$ ($a < b$ réels), alors $f$ est bornée et atteint ses bornes : il existe $c, d \in [a,b]$ tels que $f(c) \leq f(x) \leq f(d)$ pour tout $x \in [a,b]$.

## Quelle est l'image d'un segment par une fonction continue ? {#image-segment}
Un segment $[m, M]$, avec $m = \min f$ et $M = \max f$ (bornes atteintes, plus le théorème des valeurs intermédiaires). En général, ce n'est pas $[f(a), f(b)]$.

## Contre-exemple : intervalle non fermé {#non-ferme}
$x \mapsto \frac1x$ sur $]0,1]$ n'est pas majorée ; $x \mapsto x$ sur $[0,1[$ est bornée mais n'atteint pas $1$.

## Contre-exemple : intervalle non borné {#non-borne}
$x \mapsto \frac{x}{1+|x|}$ sur $\mathbb{R}$ est bornée et n'atteint ni $-1$ ni $1$ ($\arctan$ se comporte de même avec $\pm\frac{\pi}{2}$).

## Outil principal de la démonstration {#outil}
Le théorème de Bolzano-Weierstrass : on extrait une suite convergente ; sa limite reste dans $[a,b]$ parce que le segment est fermé ; on conclut par continuité.

## $f$ continue et strictement positive sur $[a,b]$ : que dire de plus ? {#minoration}
Il existe $m > 0$ tel que $f \geq m$ sur $[a,b]$ (prendre $m = \min f$). Faux sur $]0,1]$ avec $x \mapsto x$.

## Méthode : maximum d'une fonction continue sur $\mathbb{R}$ {#methode-r}
Si $f \to 0$ en $\pm\infty$ et $f(x_0) > 0$, choisir $A$ tel que $f < f(x_0)$ hors de $[-A,A]$ (avec $x_0 \in [-A,A]$), puis appliquer le théorème sur $[-A,A]$.
