---
notions: [petit-theoreme-fermat]
origine: lemme
relecture: a-relire
---

## Énonce le petit théorème de Fermat (deux formes) {#enonce}
$p$ premier. (1) Pour tout $a \in \mathbb{Z}$, $a^p \equiv a \pmod p$. (2) Pour tout $a \in \mathbb{Z}$ non divisible par $p$, $a^{p-1} \equiv 1 \pmod p$.

## Preuve par le binôme : quel fait clé ? {#binome}
$p \mid \binom{p}{k}$ pour $1 \leq k \leq p - 1$ (car $k\binom{p}{k} = p\binom{p-1}{k-1}$ et $p \nmid k$), d'où $(a + 1)^p \equiv a^p + 1 \pmod p$, puis récurrence sur $a$.

## Preuve par Lagrange {#lagrange}
Les restes non nuls modulo $p$ forment un groupe de cardinal $p - 1$ pour la multiplication modulo $p$ (inverses par Bézout) ; l'ordre de $a$ dans ce groupe divise $p - 1$, donc $a^{p-1} \equiv 1 \pmod p$.

## La réciproque est-elle vraie ? {#reciproque}
Non : $341 = 11 \times 31$ et $2^{340} \equiv 1 \pmod{341}$, car $2^{10} = 1024 = 3 \times 341 + 1$.

## L'ordre de $a$ modulo $p$ vaut-il $p - 1$ ? {#ordre}
Pas forcément ; il divise $p - 1$. Modulo $7$, $2$ est d'ordre $3$.

## Calculer $a^N \bmod p$ avec Fermat ($p \nmid a$) {#methode}
On écrit $N = (p - 1)q + r$ avec $0 \leq r < p - 1$ ; alors $a^N \equiv a^r \pmod p$.
