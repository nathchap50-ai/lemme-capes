---
notions: [raisonnement-par-recurrence]
origine: lemme
relecture: a-relire
---

## Les étapes d'une récurrence simple {#etapes}
Nommer l'assertion $P(n)$ ; initialisation : $P(n_0)$ ; hérédité : soit **un** entier $n \geq n_0$ tel que $P(n)$, montrer $P(n+1)$ ; conclusion : $P(n)$ pour tout $n \geq n_0$.

## Pourquoi l'initialisation est-elle indispensable ? {#initialisation}
« $9$ divise $10^n + 1$ » est héréditaire ($10^{n+1} + 1 = 10(10^n + 1) - 9$) mais fausse pour tout $n$ : $10^n + 1$ a pour reste $2$ modulo $9$.

## Récurrence forte {#forte}
Si $P(n_0)$ et si, pour tout $n \geq n_0$, « $P(k)$ pour tout $k \in \llbracket n_0, n \rrbracket$ » implique $P(n+1)$, alors $P(n)$ pour tout $n \geq n_0$. Exemple : tout entier $n \geq 2$ a un diviseur premier.

## Récurrence double {#double}
Deux initialisations, $P(n_0)$ et $P(n_0 + 1)$ ; hérédité : $P(n)$ et $P(n+1)$ impliquent $P(n+2)$. Adaptée aux suites définies par deux termes.

## D'où vient le principe de récurrence ? {#fondement}
Du bon ordre de $\mathbb{N}$ : si $P$ était fausse pour un $n \geq n_0$, le plus petit tel $m$ vérifierait $m > n_0$ et $P(m-1)$ vraie, donc $P(m)$ vraie par hérédité : contradiction.

## « Supposons $P(n)$ vraie pour tout $n$ » dans l'hérédité {#heredite}
C'est supposer ce qu'on veut démontrer. On fixe un entier $n \geq n_0$ et on suppose $P(n)$ pour **cet** $n$.
