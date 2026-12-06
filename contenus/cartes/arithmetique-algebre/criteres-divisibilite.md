---
notions: [criteres-divisibilite]
origine: lemme
relecture: a-relire
---

## Critère de divisibilité par $9$ (et par $3$), avec sa justification {#neuf}
$10 \equiv 1 \pmod 9$, donc $n \equiv$ somme de ses chiffres $\pmod 9$ (et $\pmod 3$). $9 \mid n$ si et seulement si $9$ divise la somme des chiffres.

## Critère de divisibilité par $11$ {#onze}
$10 \equiv -1 \pmod{11}$, donc $n \equiv \sum (-1)^k a_k \pmod{11}$ : somme alternée des chiffres, en partant des unités.

## Critère par $4$ et par $25$ {#quatre}
$100 \equiv 0 \pmod 4$ et $\pmod{25}$ : $n$ a le même reste que le nombre formé par ses deux derniers chiffres.

## La somme des chiffres est-elle le reste modulo $9$ ? {#reste}
Non, seulement un nombre congru : pour $58$, la somme vaut $13$ et le reste $4$.

## Comment tester la divisibilité par $12$ ? {#douze}
Par $3$ **et** par $4$, car $\operatorname{pgcd}(3, 4) = 1$. « Par $2$ et par $6$ » ne suffit pas : $6$ en est un contre-exemple.

## Démontrer le critère par $9$ sans congruences {#sans-congruence}
$10^k - 1 = 9 \times \overline{11\cdots1}$, donc $n - \sum a_k = \sum a_k (10^k - 1)$ est multiple de $9$.
