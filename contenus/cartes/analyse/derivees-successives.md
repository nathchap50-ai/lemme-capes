---
notions: [derivees-successives]
origine: lemme
relecture: a-relire
---

## Définis « $f$ est de classe $\mathcal{C}^n$ sur $I$ » {#classe-cn}
$f$ est $n$ fois dérivable sur $I$ et $f^{(n)}$ est continue sur $I$.

## Énonce la formule de Leibniz {#leibniz}
Si $f$ et $g$ sont $n$ fois dérivables sur $I$ : $(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n-k)}$.

## Quel ingrédient dans la preuve de Leibniz ? {#leibniz-preuve}
Une récurrence sur $n$, une réindexation, et la formule de Pascal $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$.

## Une fonction dérivable sur $\mathbb{R}$ qui n'est pas $\mathcal{C}^1$ {#derivable-non-c1}
$x \mapsto x^2\sin\frac1x$, prolongée par $0$ en $0$ : $f'(0) = 0$ mais $f'(x) = 2x\sin\frac1x - \cos\frac1x$ n'a pas de limite en $0$.

## Une fonction $\mathcal{C}^n$ sur $\mathbb{R}$ qui n'est pas $n+1$ fois dérivable {#cn-non-dn1}
$x \mapsto x^n|x|$ : sa dérivée est $(n+1)x^{n-1}|x|$ ; on descend jusqu'à $|x|$.

## Dérivée $n$-ième de $\sin$ {#sin}
$\sin^{(n)}(x) = \sin\left(x + n\frac{\pi}{2}\right)$.

## Dérivée $n$-ième de $x \mapsto \frac{1}{1-x}$ {#inverse}
$\frac{n!}{(1-x)^{n+1}}$ sur $]-\infty, 1[$.

## Dérivée $n$-ième de $\ln$ ($n \geq 1$) {#ln}
$\ln^{(n)}(x) = \frac{(-1)^{n-1}(n-1)!}{x^n}$ sur $]0, +\infty[$.

## Réflexe : $(P\,g)^{(n)}$ avec $P$ polynôme de degré $d$ {#polynome}
Dans Leibniz, seuls les termes où $P$ est dérivé au plus $d$ fois sont non nuls : la somme a au plus $d+1$ termes.
