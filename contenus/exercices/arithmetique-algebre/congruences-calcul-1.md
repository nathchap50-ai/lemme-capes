---
id: congruences-calcul-1
type: calcul
titre: "Une somme de puissances modulo 5"
notions: [congruences]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [exposant-reduit-modulo-n]
reponse: '3'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le reste de la division euclidienne de $2^{2026} + 3^{2026}$ par $5$.

## Indices
1. Calcule les premières puissances de $2$ et de $3$ modulo $5$.
2. Quel est le premier exposant $k \geq 1$ pour lequel $2^k \equiv 1 \pmod 5$ ? Et pour $3$ ?
3. Divise $2026$ par $4$.

## Étape clé
Repérer la période : $2^4 \equiv 3^4 \equiv 1 \pmod 5$, puis écrire $2026 = 4 \times 506 + 2$.

## Corrigé
Modulo $5$ : $2^2 = 4$, $2^4 = 16 \equiv 1$ ; $3^2 = 9 \equiv 4$, $3^4 \equiv 16 \equiv 1$.

Comme $2026 = 4 \times 506 + 2$ :
$$
2^{2026} = (2^4)^{506} \times 2^2 \equiv 4, \qquad 3^{2026} = (3^4)^{506} \times 3^2 \equiv 4 \pmod 5.
$$
Donc $2^{2026} + 3^{2026} \equiv 8 \equiv 3 \pmod 5$. Le reste est $3$.

## Erreurs fréquentes
- Réduire l'exposant modulo $5$ ($2026 \equiv 1$) et répondre $2 + 3 = 5 \equiv 0$.
- Donner $8$ comme reste.
