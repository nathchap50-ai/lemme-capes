---
notions: [anneaux-z-nz]
origine: lemme
relecture: a-relire
---

## Que faut-il vérifier pour définir $\bar a + \bar b = \overline{a + b}$ et $\bar a \bar b = \overline{ab}$ ? {#bien-defini}
Que le résultat ne dépend pas des représentants choisis : c'est la compatibilité de la congruence modulo $n$ avec $+$ et $\times$.

## Quand $\bar a$ est-il inversible dans $\mathbb{Z}/n\mathbb{Z}$ ? {#inversibles}
Si et seulement si $\operatorname{pgcd}(a, n) = 1$. Si $au + nv = 1$, l'inverse est $\bar u$.

## Quand $\mathbb{Z}/n\mathbb{Z}$ ($n \geq 2$) est-il un corps ? {#corps}
Si et seulement si $n$ est premier ; c'est aussi la condition pour qu'il soit intègre.

## Cardinal du groupe des inversibles de $\mathbb{Z}/n\mathbb{Z}$ {#cardinal}
$\varphi(n)$, le nombre d'entiers de $\llbracket 1, n \rrbracket$ premiers avec $n$.

## $(\mathbb{Z}/8\mathbb{Z})^\times$ est-il engendré par un seul élément ? {#z8}
Non : $\{\bar 1, \bar 3, \bar 5, \bar 7\}$ et chaque élément vérifie $x^2 = \bar 1$. Le groupe additif $(\mathbb{Z}/8\mathbb{Z}, +)$, lui, est engendré par $\bar 1$.

## Inverse de $\bar 7$ dans $\mathbb{Z}/26\mathbb{Z}$ {#exemple}
$3 \times 26 - 11 \times 7 = 1$, donc l'inverse est $\overline{-11} = \overline{15}$ ; contrôle : $7 \times 15 = 105 = 4 \times 26 + 1$.
