---
notions: [nombres-decimaux-approximations]
origine: lemme
relecture: a-relire
---

## Définir un nombre décimal {#definition}
Un nombre de la forme $\frac{k}{10^n}$ avec $k \in \mathbb{Z}$ et $n \in \mathbb{N}$. On a $\mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q}$.

## Critère pour qu'un rationnel soit décimal {#critere}
Écrit sous forme **irréductible** $\frac{p}{q}$ ($q \geq 1$), il est décimal si et seulement si $q$ n'a pas d'autres facteurs premiers que $2$ et $5$. Sur une forme non irréductible, le critère est faux : $\frac{3}{6} = 0{,}5$.

## Pourquoi $\frac{1}{3}$ n'est-il pas décimal ? {#un-tiers}
$\frac{1}{3} = \frac{k}{10^n}$ donnerait $10^n = 3k$, donc $3 \mid 2^n 5^n$, impossible.

## Valeurs approchées décimales de $x$ à $10^{-n}$ près {#approximations}
Par défaut $d_n = \frac{\lfloor 10^n x \rfloor}{10^n}$, par excès $d_n + 10^{-n}$ ; $d_n \leq x < d_n + 10^{-n}$. Pour $x = -2{,}37$ et $n = 1$ : $-2{,}4$ et $-2{,}3$.

## Rationnel et développement décimal {#periodique}
Un réel est rationnel si et seulement si son développement décimal est périodique à partir d'un certain rang. Un développement illimité ne suffit pas à être irrationnel : $\frac{1}{3} = 0{,}333\ldots$

## $0{,}999\ldots = 1$ {#neuf}
C'est la somme $\sum_{k \geq 1} 9 \times 10^{-k} = 9 \times \frac{1/10}{1 - 1/10} = 1$. Tout décimal non nul a deux développements illimités.
