---
id: groupe-racines-unite-demo-1
type: demonstration
titre: "Racines primitives"
notions: [groupe-racines-unite, groupes-cycliques]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [racine-unite-donc-primitive]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 1$, $\omega = e^{2i\pi/n}$ et $k \in \mathbb{Z}$. Montre que $\omega^k$ engendre $\mathbb{U}_n$ si et seulement si $\operatorname{pgcd}(k, n) = 1$.

## Indices
1. $\omega^k$ engendre $\mathbb{U}_n$ si et seulement si $\omega \in \langle \omega^k \rangle$.
2. Traduis $\omega = (\omega^k)^u$ par une congruence sur les exposants.
3. $\omega^a = \omega^b \iff a \equiv b \pmod n$, car $\omega$ est d'ordre $n$.

## Étape clé
$\omega \in \langle \omega^k \rangle \iff$ il existe $u \in \mathbb{Z}$ tel que $ku \equiv 1 \pmod n$ $\iff$ $\bar k$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$.

## Corrigé
Comme $\mathbb{U}_n = \langle \omega \rangle$, le sous-groupe $\langle \omega^k \rangle$ est égal à $\mathbb{U}_n$ si et seulement s'il contient $\omega$ (s'il contient $\omega$, il contient toutes ses puissances).

$\omega$ est d'ordre $n$, donc $\omega^a = \omega^b \iff n \mid a - b$. Ainsi
$$
\omega \in \langle \omega^k \rangle \iff \exists u \in \mathbb{Z},\ \omega^{ku} = \omega \iff \exists u, v \in \mathbb{Z},\ ku = 1 + nv \iff \exists u, v,\ ku - nv = 1.
$$
Par le théorème de Bézout, cette dernière condition équivaut à $\operatorname{pgcd}(k, n) = 1$.

Conséquence : il y a $\varphi(n)$ racines primitives $n$-ièmes de l'unité.
