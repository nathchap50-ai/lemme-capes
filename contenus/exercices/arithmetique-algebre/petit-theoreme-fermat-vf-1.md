---
id: petit-theoreme-fermat-vf-1
type: vrai-faux
titre: "Un test de primalité"
notions: [petit-theoreme-fermat]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [reciproque-fermat]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $n \geq 3$ est un entier tel que $2^{n-1} \equiv 1 \pmod n$, alors $n$ est premier.

On pourra regarder $n = 341$, en remarquant que $2^{10} = 1024$.

## Indices
1. Factorise $341$.
2. Calcule $2^{10}$ modulo $341$.
3. Déduis-en $2^{340}$ modulo $341$.

## Étape clé
$2^{10} = 1024 = 3 \times 341 + 1$, donc $2^{10} \equiv 1 \pmod{341}$.

## Corrigé
**Faux.** $341 = 11 \times 31$ n'est pas premier. Or $2^{10} = 1024 = 3 \times 341 + 1 \equiv 1 \pmod{341}$, donc
$$
2^{340} = (2^{10})^{34} \equiv 1 \pmod{341}.
$$
C'est la réciproque du petit théorème de Fermat qui est en jeu, et elle est fausse. Ce test reste utile dans l'autre sens : si $2^{n-1} \not\equiv 1 \pmod n$, alors $n$ n'est sûrement pas premier.
