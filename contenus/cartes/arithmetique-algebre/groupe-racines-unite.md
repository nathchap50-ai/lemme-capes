---
notions: [groupe-racines-unite]
origine: lemme
relecture: a-relire
---

## Décris $\mathbb{U}_n$ ($n \geq 1$) {#definition}
$\mathbb{U}_n = \{z \in \mathbb{C},\ z^n = 1\} = \{e^{2ik\pi/n},\ k \in \llbracket 0, n - 1 \rrbracket\}$ : $n$ éléments, sous-groupe de $(\mathbb{U}, \times)$.

## Pourquoi $\mathbb{U}_n$ est-il cyclique ? {#cyclique}
Il est engendré par $\omega = e^{2i\pi/n}$ ; $\bar k \mapsto \omega^k$ est un isomorphisme de $(\mathbb{Z}/n\mathbb{Z}, +)$ sur $(\mathbb{U}_n, \times)$.

## Quand $\omega^k$ est-elle une racine primitive $n$-ième ? {#primitives}
Si et seulement si $\operatorname{pgcd}(k, n) = 1$ ; il y en a $\varphi(n)$. Pour $n = 4$ : $i$ et $-i$, pas $-1$.

## Que vaut $\sum_{k=0}^{n-1} \omega^k$ pour $n \geq 2$ ? {#somme}
$0$ : c'est $\frac{1 - \omega^n}{1 - \omega}$ avec $\omega \neq 1$ et $\omega^n = 1$.

## Sous-groupes finis de $\mathbb{C}^*$ {#sous-groupes}
Tout sous-groupe fini de $\mathbb{C}^*$ de cardinal $n$ est $\mathbb{U}_n$ : par Lagrange, ses éléments vérifient $z^n = 1$.

## Interprétation géométrique de $\mathbb{U}_n$ ($n \geq 3$) {#geometrie}
Les sommets d'un polygone régulier à $n$ côtés inscrit dans le cercle unité, dont $1$ est un sommet.
