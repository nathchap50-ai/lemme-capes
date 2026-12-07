---
notions: [theoreme-valeurs-intermediaires]
origine: lemme
relecture: a-relire
---

## Énonce le théorème des valeurs intermédiaires {#enonce}
Soit $f$ continue sur un intervalle $I$, et $a < b$ dans $I$. Pour tout réel $y$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a,b]$ tel que $f(c) = y$.

## Forme « image d'un intervalle » {#image-intervalle}
L'image d'un intervalle par une fonction continue (à valeurs réelles) est un intervalle.

## Contre-exemple si $f$ n'est pas continue {#sans-continuite}
La partie entière sur $[0,1]$ : elle vaut $0$ en $0$, $1$ en $1$, et ne prend jamais la valeur $\frac12$.

## Contre-exemple si l'ensemble de départ n'est pas un intervalle {#sans-intervalle}
$x \mapsto \frac{x}{|x|}$ sur $[-1,0[\,\cup\,]0,1]$ : continue, vaut $-1$ et $1$, ne s'annule pas.

## Le théorème donne-t-il l'unicité ? {#unicite}
Non, seulement l'existence ($\sin$ s'annule trois fois sur $[-\frac{\pi}{2}, \frac{5\pi}{2}]$). Pour l'unicité, il faut par exemple la stricte monotonie.

## Une fonction qui vérifie la propriété des valeurs intermédiaires est-elle continue ? {#reciproque}
Non : $f(x) = \sin\frac1x$ pour $x \neq 0$, $f(0) = 0$. Elle envoie tout intervalle sur un intervalle, mais $f\big(\frac{1}{\pi/2 + 2n\pi}\big) = 1$ ne tend pas vers $f(0) = 0$.

## Méthode : un polynôme de degré impair a une racine réelle {#degre-impair}
$P(x) = a_n x^n\big(1 + \varepsilon(x)\big)$ avec $\varepsilon(x) \to 0$ en $\pm\infty$ et $n$ impair : $P(-A)$ et $P(A)$ sont de signes opposés pour $A$ assez grand (quel que soit le signe de $a_n$). On applique le théorème sur $[-A,A]$.

## Méthode : point fixe d'une fonction continue $f : [0,1] \to [0,1]$ {#point-fixe}
On pose $g(x) = f(x) - x$ : $g(0) \geq 0$ et $g(1) \leq 0$, donc $g$ s'annule sur $[0,1]$.
