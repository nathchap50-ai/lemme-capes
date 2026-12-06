---
notions: [valeur-absolue-intervalles]
origine: lemme
relecture: a-relire
---

## Trois façons d'écrire $|x|$ {#definition}
$|x| = x$ si $x \geq 0$, $-x$ sinon ; $|x| = \max(x, -x) = \sqrt{x^2}$. Et $|a - b|$ est la distance entre $a$ et $b$.

## $|x - a| \leq r$ avec $r \geq 0$ {#distance}
$\iff a - r \leq x \leq a + r \iff x \in [a - r, a + r]$ : la distance de $x$ à $a$ est au plus $r$.

## $|x| \geq r$ avec $r \geq 0$ {#superieur}
$\iff x \leq -r$ **ou** $x \geq r$. C'est une disjonction, pas une conjonction.

## Inégalités triangulaires {#triangulaire}
$|x + y| \leq |x| + |y|$, avec égalité si et seulement si $xy \geq 0$ ; et $\big||x| - |y|\big| \leq |x - y|$.

## Encadrer $x - y$ connaissant $a \leq x \leq b$ et $c \leq y \leq d$ {#difference}
On encadre $-y$ : $-d \leq -y \leq -c$, puis on additionne : $a - d \leq x - y \leq b - c$. On ne soustrait jamais des inégalités membre à membre.

## Qu'est-ce qu'un intervalle de $\mathbb{R}$ ? {#intervalle}
Une partie $I$ telle que, si $x, y \in I$ et $x \leq z \leq y$, alors $z \in I$. Une borne infinie est toujours ouverte.
