---
notions: [changement-de-variable]
origine: lemme
relecture: a-relire
---

## Énoncer la formule du changement de variable {#enonce}
Si $\varphi$ est $C^1$ sur $[\alpha,\beta]$ et $f$ continue sur un intervalle contenant $\varphi([\alpha,\beta])$ : $\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$.

## Faut-il que $\varphi$ soit bijective ? {#bijectivite}
Non pour la formule. Mais pour poser $x=\varphi(t)$ dans $\int_a^bf$, il faut trouver $\alpha,\beta$ avec $\varphi(\alpha)=a$, $\varphi(\beta)=b$ : en pratique on prend $\varphi$ bijective.

## Les trois choses à changer {#trois-changements}
La fonction ($f(\varphi(t))$), l'élément différentiel ($\mathrm{d}x=\varphi'(t)\,\mathrm{d}t$) et les bornes.

## $\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$ {#quart-disque}
$x=\sin t$, $t\in\left[0,\frac\pi2\right]$ : $\int_0^{\pi/2}\cos^2t\,\mathrm{d}t=\frac\pi4$ (aire d'un quart de disque unité).

## Pourquoi $x=\frac1t$ est interdit dans $\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}$ ? {#piege-inverse}
$t\mapsto\frac1t$ n'est pas définie en $0\in[-1,1]$ ; le calcul formel donne $I=-I$, donc $0$, au lieu de $\frac\pi2$.

## Intégrale d'une fonction impaire sur $[-a,a]$ {#parite}
$0$, si la fonction est continue (changement $x=-t$). Pour une fonction paire : $2\int_0^af$.

## Intégrale d'une fonction $T$-périodique sur une période {#periodicite}
$\int_a^{a+T}f=\int_0^Tf$ pour tout $a$, si $f$ est continue sur $\mathbb{R}$.

## Le changement de variable est-il au programme du lycée ? {#lycee}
Pas sous forme générale. On y rencontre les cas affines et les primitives de $(v'\circ u)\,u'$, qui en sont la version « primitive ».
