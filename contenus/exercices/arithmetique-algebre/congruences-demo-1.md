---
id: congruences-demo-1
type: demonstration
titre: "Une divisibilité par 7 pour tout n"
notions: [congruences]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que pour tout $n \in \mathbb{N}$, $7$ divise $3^{2n+1} + 2^{n+2}$.

## Indices
1. Écris $3^{2n+1} = 3 \times 9^n$ et $2^{n+2} = 4 \times 2^n$.
2. À quoi $9$ est-il congru modulo $7$ ?
3. Tu peux aussi faire une récurrence, mais les congruences vont plus vite.

## Étape clé
$9 \equiv 2 \pmod 7$, donc les deux termes sont des multiples de $2^n$ modulo $7$.

## Corrigé
Soit $n \in \mathbb{N}$. On a $3^{2n+1} = 3 \times 9^n$ et $9 \equiv 2 \pmod 7$, donc $9^n \equiv 2^n$ et $3^{2n+1} \equiv 3 \times 2^n \pmod 7$. D'autre part $2^{n+2} = 4 \times 2^n$. Ainsi
$$
3^{2n+1} + 2^{n+2} \equiv 3 \times 2^n + 4 \times 2^n = 7 \times 2^n \equiv 0 \pmod 7.
$$
Contrôle : $n = 0$ donne $3 + 4 = 7$ ; $n = 1$ donne $27 + 8 = 35$.

## Erreurs fréquentes
- Écrire $3^{2n+1} \equiv 3^{2n} \times 3$ puis « réduire » $2n$ modulo $7$.
