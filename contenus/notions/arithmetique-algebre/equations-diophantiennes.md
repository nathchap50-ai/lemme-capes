---
id: equations-diophantiennes
titre: "Équations diophantiennes ax + by = c"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[lemme-de-gauss]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-bezout]]", "[[algorithme-euclide]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $a, b \in \mathbb{Z}$ non tous deux nuls, $c \in \mathbb{Z}$ et $d = \operatorname{pgcd}(a, b)$. On cherche les couples $(x, y) \in \mathbb{Z}^2$ tels que $ax + by = c$.

**Existence.** L'équation a des solutions si et seulement si $d \mid c$ (sens direct : $d$ divise $ax + by$ ; réciproque : [[theoreme-bezout]]).

**Solutions.** Si $d \mid c$, on écrit $a = da'$, $b = db'$, $c = dc'$ avec $\operatorname{pgcd}(a', b') = 1$. Si $(x_0, y_0)$ est une solution particulière, l'ensemble des solutions est
$$
\{(x_0 + kb',\ y_0 - ka'),\ k \in \mathbb{Z}\}.
$$

**Preuve de la forme des solutions.** Si $(x, y)$ est solution, $a'(x - x_0) = -b'(y - y_0)$ ; comme $b' \mid a'(x - x_0)$ et $\operatorname{pgcd}(a', b') = 1$, le [[lemme-de-gauss]] donne $x - x_0 = kb'$, puis $y - y_0 = -ka'$ (si $b' \neq 0$ ; le cas $b = 0$ se traite directement). Réciproquement, ces couples sont solutions.

## Exemples et contre-exemples

- $252x + 198y = 36$ : $d = 18$ divise $36$. De $4 \times 252 - 5 \times 198 = 18$ (voir [[algorithme-euclide]]), on tire la solution $(8, -10)$. Avec $a' = 14$, $b' = 11$ : solutions $(8 + 11k,\ -10 - 14k)$, $k \in \mathbb{Z}$.
- $6x + 10y = 7$ n'a pas de solution : $2$ divise le membre de gauche, pas $7$.
- Écrire $(x_0 + kb, y_0 - ka)$ avec $a, b$ non simplifiés oublie des solutions : pour $2x + 4y = 2$, on manquerait $(3, -1)$ à partir de $(1, 0)$.

## Erreurs classiques

- Oublier de diviser par $d$ avant d'écrire la solution générale.
- Ne montrer qu'une inclusion (« les solutions sont de cette forme ») sans la réciproque.
- Invoquer le lemme de Gauss sans avoir établi que $a'$ et $b'$ sont premiers entre eux.

## À l'oral

Bac+5 : leçons 07 (PGCD) et 25 (modélisation : problèmes de rendu de monnaie, de dates, de calendriers). La résolution de $ax + by = c$ est au programme de terminale (option mathématiques expertes). Interprétation géométrique : points à coordonnées entières d'une droite, régulièrement espacés.
