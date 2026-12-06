---
notions: [densite-dans-r]
origine: lemme
relecture: a-relire
---

## Définir « $D$ est dense dans $\mathbb{R}$ » (deux formulations) {#definition}
Pour tous réels $a < b$, $]a, b[ \cap D \neq \varnothing$. De façon équivalente : tout réel est limite d'une suite d'éléments de $D$.

## Idée de la preuve de la densité de $\mathbb{Q}$ {#preuve-q}
Pour $a < b$ : Archimède donne $q \in \mathbb{N}^*$ avec $q(b - a) > 1$ ; avec $p = \lfloor qa \rfloor + 1$, on a $qa < p \leq qa + 1 < qb$, donc $a < \frac{p}{q} < b$.

## Densité des irrationnels à partir de celle de $\mathbb{Q}$ {#preuve-irrationnels}
$]a - \sqrt{2}, b - \sqrt{2}[$ contient un rationnel $r$ ; alors $r + \sqrt{2} \in\, ]a, b[$ est irrationnel.

## Une suite de décimaux qui converge vers $x$ {#decimaux}
$\frac{\lfloor 10^n x \rfloor}{10^n} \to x$, car $0 \leq x - \frac{\lfloor 10^n x \rfloor}{10^n} < 10^{-n}$. Donc $\mathbb{D}$ est dense.

## Dense veut-il dire infini ? {#dense-infini}
Non : $\mathbb{Z}$ est infini et non dense ($]0, 1[ \cap \mathbb{Z} = \varnothing$). En revanche, toute partie dense rencontre chaque intervalle ouvert en une infinité de points.

## $f$ continue sur $\mathbb{R}$, nulle sur $\mathbb{Q}$ : conclusion ? {#continue-nulle}
$f = 0$ : tout $x$ est limite d'une suite $(r_n)$ de rationnels et $f(x) = \lim f(r_n) = 0$. Sans continuité, faux : $\mathbf{1}_{\mathbb{R} \setminus \mathbb{Q}}$.
