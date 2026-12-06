---
notions: [lemme-de-gauss]
origine: lemme
relecture: a-relire
---

## Énonce le lemme de Gauss {#enonce}
Soit $a, b, c \in \mathbb{Z}$. Si $a \mid bc$ et $\operatorname{pgcd}(a, b) = 1$, alors $a \mid c$.

## Démontre le lemme de Gauss en une ligne {#preuve}
Bézout : $au + bv = 1$, donc $c = acu + bcv$ ; $a$ divise $acu$ et $bcv$ (car $a \mid bc$), donc $a \mid c$.

## Quel cas particulier donne le lemme d'Euclide ? {#euclide}
$a = p$ premier : si $p \mid bc$ et $p \nmid b$, alors $\operatorname{pgcd}(p, b) = 1$ et $p \mid c$.

## Si $a \mid n$ et $b \mid n$, quand peut-on conclure $ab \mid n$ ? {#produit}
Quand $\operatorname{pgcd}(a, b) = 1$ : $n = ak$, $b \mid ak$, donc $b \mid k$. Sans l'hypothèse : $4 \mid 12$, $6 \mid 12$, $24 \nmid 12$.

## Quand peut-on simplifier $ka \equiv kb \pmod n$ ? {#simplification}
Quand $\operatorname{pgcd}(k, n) = 1$. Sinon : $2 \times 1 \equiv 2 \times 4 \pmod 6$ mais $1 \not\equiv 4 \pmod 6$.

## Résous $7x = 12y$ dans $\mathbb{Z}^2$ {#exemple}
$7 \mid 12y$ et $\operatorname{pgcd}(7, 12) = 1$ donnent $y = 7k$, puis $x = 12k$ ; réciproquement ces couples conviennent ($k \in \mathbb{Z}$).
