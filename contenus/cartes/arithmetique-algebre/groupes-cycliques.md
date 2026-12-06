---
notions: [groupes-cycliques]
origine: lemme
relecture: a-relire
---

## Monogène et cyclique : quelle différence ? {#definition}
Monogène : $G = \langle x \rangle$ pour un $x \in G$. Cyclique : monogène **et fini**. $(\mathbb{Z}, +)$ est monogène, pas cyclique.

## Classification des groupes monogènes {#classification}
Infini : isomorphe à $(\mathbb{Z}, +)$. Cyclique de cardinal $n$ : isomorphe à $(\mathbb{Z}/n\mathbb{Z}, +)$, par $\bar k \mapsto x^k$.

## Générateurs de $(\mathbb{Z}/n\mathbb{Z}, +)$ {#generateurs}
Les $\bar k$ avec $\operatorname{pgcd}(k, n) = 1$ ; il y en a $\varphi(n)$.

## Ordre de $x^k$ dans un groupe cyclique $\langle x \rangle$ de cardinal $n$ {#ordre-puissance}
$\dfrac{n}{\operatorname{pgcd}(k, n)}$. Dans $\mathbb{Z}/12\mathbb{Z}$, $\bar 8$ est d'ordre $3$.

## Sous-groupes d'un groupe cyclique de cardinal $n$ {#sous-groupes}
Pour chaque diviseur $d$ de $n$, un unique sous-groupe de cardinal $d$, lui-même cyclique.

## Un groupe de cardinal premier $p$ est-il cyclique ? {#premier}
Oui : un élément $x \neq e$ a un ordre qui divise $p$ et vaut plus que $1$, donc $p$ ; il engendre le groupe.
