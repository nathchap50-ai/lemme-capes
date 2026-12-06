---
notions: [congruences]
origine: lemme
relecture: a-relire
---

## Définis $a \equiv b \pmod n$ {#definition}
Pour $n \in \mathbb{N}^*$ et $a, b \in \mathbb{Z}$ : $n \mid a - b$. De façon équivalente, $a$ et $b$ ont le même reste dans la division par $n$.

## Compatibilité avec les opérations {#compatibilite}
Si $a \equiv b$ et $c \equiv d \pmod n$, alors $a + c \equiv b + d$, $ac \equiv bd$ et $a^k \equiv b^k \pmod n$ pour $k \in \mathbb{N}$. Pour le produit : $ac - bd = a(c - d) + d(a - b)$.

## Peut-on réduire un exposant modulo $n$ ? {#exposant}
Non : $2 \equiv 7 \pmod 5$, mais $2^2 = 4$ et $2^7 = 128 \equiv 3 \pmod 5$. On réduit l'exposant modulo l'ordre de l'élément.

## Quand peut-on simplifier $ka \equiv kb \pmod n$ ? {#simplification}
Si $\operatorname{pgcd}(k, n) = 1$ (lemme de Gauss). Sinon : $2 \times 3 \equiv 2 \times 0 \pmod 6$ et $3 \not\equiv 0 \pmod 6$.

## Restes possibles d'un carré modulo $4$ et modulo $8$ {#carres}
Modulo $4$ : $0$ ou $1$. Modulo $8$ : $0$, $1$ ou $4$ ; le carré d'un impair est congru à $1$ modulo $8$.

## Méthode pour le reste de $3^{100}$ modulo $7$ {#methode-puissance}
Chercher une petite puissance congrue à $\pm 1$ : $3^3 = 27 \equiv -1$, donc $3^6 \equiv 1$ et $3^{100} = (3^6)^{16} \times 3^4 \equiv 81 \equiv 4 \pmod 7$.
