---
notions: [division-euclidienne-polynomes]
origine: lemme
relecture: a-relire
---

## Énonce la division euclidienne dans $\mathbb{K}[X]$ {#enonce}
Pour $A, B \in \mathbb{K}[X]$ avec $B \neq 0$, il existe un unique couple $(Q, R)$ tel que $A = BQ + R$ et $\deg R < \deg B$.

## Reste de la division de $P$ par $X - a$ {#reste-x-a}
La constante $P(a)$. Donc $(X - a) \mid P \iff P(a) = 0$.

## Pourquoi le quotient et le reste sont-ils uniques ? {#unicite}
$BQ + R = BQ' + R'$ donne $B(Q - Q') = R' - R$, de degré $< \deg B$ : cela force $Q = Q'$, puis $R = R'$.

## Reste de la division par un polynôme de degré $2$ à racines distinctes $a, b$ {#degre-deux}
$R = \alpha X + \beta$, et l'on évalue $A$ en $a$ et en $b$ : $A(a) = \alpha a + \beta$, $A(b) = \alpha b + \beta$.

## Et si le diviseur est $(X - a)^2$ ? {#racine-double}
On évalue en $a$ l'égalité $A = (X - a)^2 Q + R$ et sa dérivée : $A(a) = R(a)$ et $A'(a) = R'(a)$.

## Pourquoi faut-il un corps (ou $B$ unitaire) ? {#corps}
On divise par le coefficient dominant de $B$ : dans $\mathbb{Z}[X]$, on ne peut pas diviser $X^2$ par $2X$ avec un quotient entier.
