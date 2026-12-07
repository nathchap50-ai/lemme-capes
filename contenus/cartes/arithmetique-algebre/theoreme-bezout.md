---
notions: [theoreme-bezout]
origine: lemme
relecture: a-relire
---

## Énonce l'identité de Bézout {#identite}
Pour $a, b \in \mathbb{Z}$, il existe $u, v \in \mathbb{Z}$ tels que $au + bv = \operatorname{pgcd}(a, b)$.

## Énonce le théorème de Bézout {#theoreme}
$a$ et $b$ sont premiers entre eux si et seulement s'il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 1$.

## De $au + bv = d$ avec $d > 0$, peut-on conclure $d = \operatorname{pgcd}(a, b)$ ? {#reciproque}
Non, seulement $\operatorname{pgcd}(a, b) \mid d$ : $2 \times 2 + 1 \times 2 = 6$ et $\operatorname{pgcd}(2, 2) = 2$. L'équivalence n'existe que pour $d = 1$.

## Les coefficients $u, v$ sont-ils uniques ? {#non-unicite}
Non : $3 \times 2 - 1 \times 5 = 1$ et $(-2) \times 2 + 1 \times 5 = 1$. Si $(u, v)$ convient, $(u + kb', v - ka')$ aussi, avec $a = da'$, $b = db'$.

## Deux preuves de l'identité de Bézout {#preuves}
Constructive : algorithme d'Euclide étendu. Structurelle : $a\mathbb{Z} + b\mathbb{Z}$ est un sous-groupe de $\mathbb{Z}$, donc égal à $d\mathbb{Z}$, et $d = \operatorname{pgcd}(a, b)$.

## À quoi sert Bézout dans $\mathbb{Z}/n\mathbb{Z}$ ? {#inverse}
Si $au + nv = 1$, alors $au \equiv 1 \pmod n$ : $u$ est un inverse de $a$ modulo $n$, et l'on peut « diviser par $a$ » modulo $n$. (Plus loin : $\bar{u}$ est l'inverse de $\bar{a}$ dans $\mathbb{Z}/n\mathbb{Z}$.)
