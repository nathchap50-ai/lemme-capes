---
notions: [corps-des-reels]
origine: lemme
relecture: a-relire
---

## Les axiomes de $\mathbb{R}$ {#axiomes}
Corps commutatif, muni d'un ordre total compatible avec l'addition ($x \leq y \Rightarrow x + z \leq y + z$) et la multiplication ($0 \leq x$, $0 \leq y \Rightarrow 0 \leq xy$), qui vérifie l'axiome de la borne supérieure.

## Quel axiome distingue $\mathbb{R}$ de $\mathbb{Q}$ ? Un exemple {#q-incomplet}
L'axiome de la borne supérieure. $\{x \in \mathbb{Q} \mid x^2 < 2\}$ est non vide, majorée par $2$, sans borne supérieure dans $\mathbb{Q}$ (elle serait $\sqrt{2}$).

## Multiplier une inégalité $x \leq y$ par $z$ {#multiplier}
Si $z \geq 0$, $xz \leq yz$ ; si $z \leq 0$, $xz \geq yz$. Sans connaître le signe de $z$, on ne peut rien dire.

## Passer à l'inverse dans une inégalité {#inverse}
Si $0 < x \leq y$, alors $0 < \frac{1}{y} \leq \frac{1}{x}$. Il faut deux nombres de même signe strict : $-1 \leq 1$, et pourtant $\frac{1}{1} \leq \frac{1}{-1}$ est faux.

## Pourquoi $1 > 0$ dans un corps ordonné ? {#un-positif}
Tout carré est positif (si $x \geq 0$, $x \cdot x \geq 0$ ; si $x \leq 0$, $-x \geq 0$ et $x^2 = (-x)^2 \geq 0$). Donc $1 = 1^2 \geq 0$, et $1 \neq 0$.

## Pourquoi $\mathbb{C}$ n'est-il pas un corps ordonné ? {#c-non-ordonne}
Sinon $i^2 \geq 0$ et $1 > 0$ donneraient $0 = i^2 + 1 > 0$.
