---
id: sous-groupes-de-z-demo-2
type: demonstration
titre: "Bézout par les sous-groupes"
notions: [sous-groupes-de-z, theoreme-bezout]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b \in \mathbb{Z}$ non tous deux nuls. On admet que les sous-groupes de $\mathbb{Z}$ sont les $n\mathbb{Z}$, $n \in \mathbb{N}$.
1. Montre que $a\mathbb{Z} + b\mathbb{Z} = \{au + bv,\ u, v \in \mathbb{Z}\}$ est un sous-groupe de $\mathbb{Z}$.
2. On écrit $a\mathbb{Z} + b\mathbb{Z} = d\mathbb{Z}$ avec $d \in \mathbb{N}$. Montre que $d = \operatorname{pgcd}(a, b)$, puis en déduire l'identité de Bézout.

## Indices
1. Pour la question 2, $a$ et $b$ sont dans $d\mathbb{Z}$ : que dire de $d$ ?
2. $d$ lui-même s'écrit $au + bv$ : que dire d'un diviseur commun de $a$ et $b$ ?

## Étape clé
Montrer que $d$ est un diviseur commun et que tout diviseur commun divise $d$.

## Corrigé
1. $0 = a \times 0 + b \times 0$ appartient à l'ensemble. Si $x = au + bv$ et $y = au' + bv'$, alors $x - y = a(u - u') + b(v - v')$ y appartient. C'est un sous-groupe.

2. $a = a \times 1 + b \times 0 \in d\mathbb{Z}$ et de même $b \in d\mathbb{Z}$ : $d$ divise $a$ et $b$. Comme $a$ et $b$ ne sont pas tous deux nuls, $d\mathbb{Z} \neq \{0\}$, donc $d \geq 1$. Par ailleurs $d \in d\mathbb{Z}$, donc $d = au + bv$ pour certains $u, v$. Si $c$ divise $a$ et $b$, il divise $au + bv = d$, donc $|c| \leq d$. Ainsi $d$ est le plus grand diviseur commun : $d = \operatorname{pgcd}(a, b)$, et l'égalité $d = au + bv$ est l'identité de Bézout.
