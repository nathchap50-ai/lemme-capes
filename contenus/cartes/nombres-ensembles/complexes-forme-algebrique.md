---
notions: [complexes-forme-algebrique]
origine: lemme
relecture: a-relire
---

## Forme algébrique d'un complexe : énoncé précis {#forme}
Tout $z \in \mathbb{C}$ s'écrit de façon **unique** $z = a + ib$ avec $(a, b) \in \mathbb{R}^2$ ; $a = \mathrm{Re}(z)$, $b = \mathrm{Im}(z)$. La partie imaginaire est un **réel** : $\mathrm{Im}(2 + 3i) = 3$.

## Produit de deux complexes sous forme algébrique {#produit}
$(a + ib)(a' + ib') = (aa' - bb') + i(ab' + a'b)$.

## Inverse de $a + ib \neq 0$ {#inverse}
$\dfrac{1}{a + ib} = \dfrac{a - ib}{a^2 + b^2}$ ($a$, $b$ réels) : on multiplie par le conjugué.

## À quelle condition peut-on identifier parties réelles et imaginaires dans $a + ib = a' + ib'$ ? {#identification}
Si $a, b, a', b'$ sont **réels**. Sinon c'est faux : $i + i \cdot 0 = 0 + i \cdot 1$.

## Pourquoi ne pas écrire $\sqrt{-1} = i$ et calculer avec ? {#racine}
La règle $\sqrt{a}\sqrt{b} = \sqrt{ab}$ ne vaut que pour $a, b \geq 0$ ; sinon $-1 = i \cdot i = \sqrt{-1}\sqrt{-1} = \sqrt{1} = 1$. La notation $\sqrt{\cdot}$ est réservée aux réels positifs.

## Peut-on comparer deux complexes avec $\leq$ ? {#ordre}
Pas d'ordre total sur $\mathbb{C}$ compatible avec les opérations : on aurait $i^2 \geq 0$ et $1 > 0$, donc $0 = i^2 + 1 > 0$.
