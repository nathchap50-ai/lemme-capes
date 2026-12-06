---
id: criteres-divisibilite-vf-1
type: vrai-faux
titre: "Divisibilité par 8"
notions: [criteres-divisibilite]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : un entier naturel est divisible par $8$ si et seulement si le nombre formé par ses trois derniers chiffres est divisible par $8$.

## Indices
1. Écris $n = 1000q + r$ où $r$ est le nombre formé par les trois derniers chiffres.
2. $1000$ est-il multiple de $8$ ?

## Étape clé
$1000 = 8 \times 125$, donc $1000 \equiv 0 \pmod 8$.

## Corrigé
**Vrai.** Soit $n \in \mathbb{N}$ et $r$ le nombre formé par ses trois derniers chiffres : $n = 1000q + r$ avec $q \in \mathbb{N}$ et $0 \leq r \leq 999$. Comme $1000 = 8 \times 125$, on a $n \equiv r \pmod 8$. Donc $8 \mid n \iff 8 \mid r$.

Exemple : $123\,456$ : $456 = 8 \times 57$, donc $8 \mid 123\,456$. Le même raisonnement avec $10^k$ donne le critère par $2^k$ (et par $5^k$) sur les $k$ derniers chiffres.
