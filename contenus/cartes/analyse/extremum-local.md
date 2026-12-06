---
notions: [extremum-local]
origine: lemme
relecture: a-relire
---

## Énonce la condition nécessaire d'extremum local {#cn}
Si $f : I \to \mathbb{R}$ est dérivable en un point $a$ **intérieur** à l'intervalle $I$ et admet un extremum local en $a$, alors $f'(a) = 0$.

## La réciproque de la condition nécessaire est-elle vraie ? {#reciproque}
Non : $f(x) = x^3$ vérifie $f'(0) = 0$, mais $f(x) < f(0) < f(y)$ pour $x < 0 < y$, donc pas d'extremum en $0$.

## Pourquoi faut-il $a$ intérieur à $I$ ? {#interieur}
La preuve approche $a$ des deux côtés. Contre-exemple : $x \mapsto x$ sur $[0,1]$ a un maximum en $1$ et sa dérivée y vaut $1$. En une extrémité droite où $f$ atteint un maximum local, on a seulement $f'(b) \geq 0$.

## Une fonction croissante peut-elle avoir un extremum local ? {#croissante}
Oui : une fonction constante est croissante et atteint un extremum (non strict) en tout point ; $x \mapsto x$ sur $[0,1]$ a un minimum en $0$. Seule une fonction strictement monotone sur un intervalle **ouvert** n'en a aucun.

## Énonce le test de la dérivée seconde {#ordre-2}
Si $f$ est dérivable sur un intervalle ouvert $I$, $a \in I$, $f'(a) = 0$ et $f'$ dérivable en $a$ avec $f''(a) > 0$, alors $f$ a un minimum local strict en $a$ ($f''(a) < 0$ : maximum local strict).

## Que conclure si $f'(a) = f''(a) = 0$ ? {#ordre-2-nul}
Rien : $x^4$ (minimum), $-x^4$ (maximum) et $x^3$ (aucun extremum) vérifient toutes les trois $f'(0) = f''(0) = 0$.

## Méthode : extremums globaux de $f$ continue sur $[a,b]$ {#methode-segment}
Ils existent (bornes atteintes). On compare les valeurs de $f$ aux points critiques de $]a,b[$, aux points de $]a,b[$ où $f$ n'est pas dérivable, et en $a$ et $b$.

## Extremum en un point où $f$ n'est pas dérivable : un exemple {#non-derivable}
$x \mapsto |x|$ a un minimum global strict en $0$, où elle n'est pas dérivable.
