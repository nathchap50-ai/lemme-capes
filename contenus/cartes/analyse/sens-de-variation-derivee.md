---
notions: [sens-de-variation-derivee]
origine: lemme
relecture: a-relire
---

## Énonce le lien entre signe de la dérivée et croissance {#enonce}
Si $f$ est dérivable sur un **intervalle** $I$ : $f$ est croissante sur $I$ si et seulement si $f' \geq 0$ sur $I$.

## Quel théorème démontre « $f' \geq 0$ implique $f$ croissante » ? {#outil}
L'égalité des accroissements finis : $f(y) - f(x) = f'(c)(y-x)$ avec $c \in \,]x,y[$.

## Contre-exemple : $f' > 0$ sur le domaine, mais $f$ non croissante {#ce-intervalle}
$f(x) = -\frac1x$ sur $\mathbb{R}^*$ : $f' > 0$ mais $f(-1) = 1 > f(1) = -1$. Le domaine n'est pas un intervalle.

## $f$ strictement croissante entraîne-t-elle $f' > 0$ ? {#strict}
Non : $x \mapsto x^3$ est strictement croissante et $f'(0) = 0$.

## Caractérise la stricte croissance d'une fonction dérivable sur un intervalle {#caracterisation}
$f' \geq 0$ et $f'$ n'est identiquement nulle sur aucun intervalle ouvert non vide inclus dans $I$ (par exemple : $f'$ ne s'annule qu'en des points isolés).

## $f'(a) > 0$ en un point : $f$ est-elle croissante près de $a$ ? {#un-point}
Pas forcément : $x + 2x^2\sin\frac1x$ (prolongée par $0$) a une dérivée $1$ en $0$ mais n'est monotone sur aucun voisinage de $0$. C'est vrai si $f'$ est continue en $a$.

## Fonction de dérivée nulle sur un intervalle {#constante}
Elle est constante. Sur une réunion d'intervalles, elle est seulement constante sur chacun.

## Méthode : montrer $e^x \geq 1 + x$ {#methode-inegalite}
Étudier $g(x) = e^x - 1 - x$ : $g' = e^x - 1$ change de signe en $0$, $g$ a un minimum global $g(0) = 0$.
