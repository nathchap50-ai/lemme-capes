---
id: complexes-forme-algebrique
titre: "Nombres complexes : forme algébrique"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-litteral]]"]
ouvre_sur: ["[[complexes-module-conjugue]]"]
voir_aussi: ["[[corps-des-reels]]", "[[anneaux-corps]]"]
origine: lemme
relecture: a-relire
---

## Définition

L'ensemble $\mathbb{C}$ des nombres complexes est un corps commutatif qui contient $\mathbb{R}$ et un élément $i$ tel que $i^2 = -1$, et dont tout élément $z$ s'écrit de façon **unique** $z = a + ib$ avec $(a, b) \in \mathbb{R}^2$ : c'est la **forme algébrique** de $z$. On note $a = \mathrm{Re}(z)$ (partie réelle) et $b = \mathrm{Im}(z)$ (partie imaginaire, qui est un **réel**).

Une construction : $\mathbb{R}^2$ muni de $(a,b) + (c,d) = (a+c, b+d)$ et $(a,b) \times (c,d) = (ac - bd,\ ad + bc)$, en identifiant $a$ à $(a, 0)$ et en posant $i = (0,1)$.

$z$ est **réel** si $\mathrm{Im}(z) = 0$, **imaginaire pur** si $\mathrm{Re}(z) = 0$.

## Énoncé

1. Pour $z = a + ib$ et $z' = a' + ib'$ : $z = z' \iff (a = a' \text{ et } b = b')$.
2. $(a + ib)(a' + ib') = (aa' - bb') + i(ab' + a'b)$.
3. Si $z = a + ib \neq 0$, alors $\dfrac{1}{z} = \dfrac{a - ib}{a^2 + b^2}$.
4. Les règles du calcul littéral (identités remarquables, [[formule-du-binome]]) restent valables dans $\mathbb{C}$, car c'est un corps commutatif.

Le plan muni d'un repère orthonormé est identifié à $\mathbb{C}$ : le point $M(a,b)$ a pour **affixe** $a + ib$.

Au lycée, les complexes sont au programme de l'option « mathématiques expertes » en terminale (forme algébrique, conjugué, module, argument, exponentielle, équations du second degré à coefficients réels).

## Exemples et contre-exemples

- $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$.
- $\dfrac{1}{1 + i} = \dfrac{1 - i}{2}$.
- $\mathrm{Im}(2 + 3i) = 3$, et non $3i$.

## Erreurs classiques

- Identifier les parties réelles et imaginaires de $a + ib = a' + ib'$ sans avoir vérifié que $a, b, a', b'$ sont réels.
- Écrire $\sqrt{-1} = i$ et utiliser $\sqrt{ab} = \sqrt{a}\sqrt{b}$ : on obtiendrait $-1 = i \cdot i = \sqrt{-1}\sqrt{-1} = \sqrt{1} = 1$. La notation $\sqrt{\cdot}$ est réservée aux réels positifs.
- Comparer deux complexes non réels avec $<$ : $\mathbb{C}$ n'a pas d'ordre compatible avec ses opérations (voir [[corps-des-reels]]).

## À l'oral

Bac+5 : leçon 09 (différentes écritures d'un nombre complexe) et leçon 43 (approche historique : Cardan, Bombelli, résolution des équations du troisième degré).
