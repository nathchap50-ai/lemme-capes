---
notions: [equations-diophantiennes]
origine: lemme
relecture: a-relire
---

## Quand $ax + by = c$ a-t-elle des solutions entières ? {#existence}
Si et seulement si $d = \operatorname{pgcd}(a, b)$ divise $c$ ($a, b$ non tous deux nuls). Sens direct : $d$ divise $ax + by$ ; réciproque : Bézout.

## Forme générale des solutions {#solutions}
Avec $a = da'$, $b = db'$ et une solution $(x_0, y_0)$ : $(x_0 + kb',\ y_0 - ka')$, $k \in \mathbb{Z}$.

## Quel résultat donne la forme des solutions ? {#gauss}
Le lemme de Gauss : $a'(x - x_0) = -b'(y - y_0)$ et $\operatorname{pgcd}(a', b') = 1$ donnent $b' \mid x - x_0$.

## Pourquoi diviser par $d$ avant d'écrire les solutions ? {#diviser}
Sinon on en perd : pour $2x + 4y = 2$, la famille $(1 + 4k, -2k)$ manque $(3, -1)$ ; la bonne est $(1 + 2k, -k)$.

## $6x + 10y = 7$ a-t-elle des solutions ? {#sans-solution}
Non : $2$ divise $6x + 10y$ mais pas $7$.

## Interprétation géométrique {#geometrie}
Les solutions sont les points à coordonnées entières de la droite $ax + by = c$ ; ils sont régulièrement espacés, de vecteur $(b', -a')$.
