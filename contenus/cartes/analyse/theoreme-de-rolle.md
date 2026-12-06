---
notions: [theoreme-de-rolle]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de Rolle {#enonce}
Soit $a < b$ et $f : [a,b] \to \mathbb{R}$ continue sur $[a,b]$, dérivable sur $]a,b[$, avec $f(a) = f(b)$. Alors il existe $c \in \,]a,b[$ tel que $f'(c) = 0$.

## Contre-exemple si $f$ n'est pas continue aux bornes {#ce-continuite}
$f(x) = x$ sur $[0,1[$, $f(1) = 0$ : dérivable sur $]0,1[$, $f(0) = f(1)$, mais $f' = 1$.

## Contre-exemple si $f$ n'est pas dérivable en un point de $]a,b[$ {#ce-derivabilite}
$x \mapsto |x|$ sur $[-1,1]$ : sa dérivée vaut $\pm 1$ là où elle existe.

## Le théorème de Rolle vaut-il pour une fonction à valeurs complexes ? {#complexe}
Non : $t \mapsto e^{it}$ sur $[0, 2\pi]$ prend la même valeur aux bornes, mais sa dérivée $ie^{it}$ est de module $1$.

## Les trois étapes de la preuve de Rolle {#preuve}
1. $f$ continue sur un segment atteint son maximum $M$ et son minimum $m$.
2. Si $m = M$, $f$ est constante.
3. Sinon l'un des deux, disons $M$, diffère de $f(a) = f(b)$, donc est atteint en $c \in \,]a,b[$ ; condition nécessaire d'extremum : $f'(c) = 0$.

## Que donne Rolle si $f'$ ne s'annule pas sur un intervalle $I$ ? {#au-plus-un-zero}
$f$ s'annule au plus une fois sur $I$ (deux zéros donneraient un zéro de $f'$ entre eux).

## Rolle itéré {#itere}
Si $f$ est $n$ fois dérivable sur $I$ et s'annule en $n+1$ points distincts, alors $f^{(n)}$ s'annule au moins une fois sur $I$.

## Polynôme réel de degré $n$ à $n$ racines réelles distinctes : que dire de $P'$ ? {#polynome}
$P'$ a une racine strictement entre deux racines consécutives de $P$, donc $n-1$ racines réelles distinctes : $P'$ est scindé à racines simples sur $\mathbb{R}$.
