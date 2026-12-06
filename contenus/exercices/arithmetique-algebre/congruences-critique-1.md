---
id: congruences-critique-1
type: critique
titre: "Réduire l'exposant modulo 7"
notions: [congruences]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [exposant-reduit-modulo-n]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève calcule le reste de $2^{100}$ dans la division par $7$. Trouve la ligne fautive et donne le bon reste.

## Raisonnement
1. $100 = 7 \times 14 + 2$, donc $100 \equiv 2 \pmod 7$.
2. Les congruences sont compatibles avec les puissances.
3. Donc $2^{100} \equiv 2^2 \pmod 7$.
4. Le reste cherché est $4$.

## Indices
1. Que dit exactement la compatibilité avec les puissances : $a \equiv b \Rightarrow a^k \equiv b^k$, ou $k \equiv \ell \Rightarrow a^k \equiv a^\ell$ ?
2. Calcule $2^3$ modulo $7$.

## Étape clé
La compatibilité porte sur la base, pas sur l'exposant ; l'exposant se réduit modulo l'ordre de $2$ modulo $7$.

## Corrigé
**La ligne 3 est fausse.** La compatibilité dit : si $a \equiv b \pmod 7$, alors $a^k \equiv b^k \pmod 7$. Elle ne permet pas de remplacer l'exposant par un entier qui lui est congru modulo $7$. Par exemple $9 \equiv 2 \pmod 7$, mais $2^9 = 512 = 7 \times 73 + 1 \equiv 1$, alors que $2^2 = 4$.

**Calcul correct.** $2^3 = 8 \equiv 1 \pmod 7$. Comme $100 = 3 \times 33 + 1$,
$$
2^{100} = (2^3)^{33} \times 2 \equiv 2 \pmod 7.
$$
Le reste est $2$.
