---
notions: [theoreme-bijection]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de la bijection {#enonce}
Si $f$ est continue et strictement monotone sur un intervalle $I$, alors $J = f(I)$ est un intervalle, $f$ réalise une bijection de $I$ sur $J$, et $f^{-1} : J \to I$ est continue et strictement monotone, de même sens que $f$.

## Énonce le corollaire utilisé au lycée {#corollaire}
Si $f$ est continue et strictement monotone sur $[a,b]$, pour tout $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x) = k$ admet une unique solution dans $[a,b]$.

## Image de $]a,b[$ par $f$ continue strictement décroissante {#image-decroissante}
$\left]\lim_{x \to b} f(x), \lim_{x \to a} f(x)\right[$ : les bornes s'échangent, et elles ne sont pas atteintes.

## Pourquoi la continuité est-elle indispensable ? {#continuite}
$f(x) = x$ sur $[0,1]$, $f(x) = x+1$ sur $]1,2]$ : strictement croissante, mais $\frac32 \in [f(0), f(2)]$ n'est pas atteint.

## La réciproque d'une bijection continue strictement croissante est-elle toujours continue ? {#reciproque-continue}
Oui si l'ensemble de départ est un intervalle. Sinon non : $g(x) = x$ sur $[0,1]$, $g(x) = x - 1$ sur $]2,3]$ ; $g^{-1}$ saute en $1$.

## Les courbes de $f$ et $f^{-1}$ {#symetrie}
Dans un repère orthonormé, elles sont symétriques par rapport à la droite d'équation $y = x$, car $(x,y)$ est sur la courbe de $f$ si et seulement si $(y,x)$ est sur celle de $f^{-1}$.

## $f^{-1}$ et $\frac1f$ {#notation}
Deux objets différents : la réciproque de $\exp$ est $\ln$, l'inverse de $\exp$ est $x \mapsto e^{-x}$.

## Une fonction continue et injective sur un intervalle est-elle monotone ? {#injective}
Oui, strictement monotone. Faux sans continuité ($x \mapsto x$ sur $[0,1[$, $x \mapsto 3 - x$ sur $[1,2]$, par exemple) ou sans intervalle ($x \mapsto \frac1x$ sur $\mathbb{R}^*$).
