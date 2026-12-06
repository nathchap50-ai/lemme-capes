---
id: racines-multiplicite-vf-1
type: vrai-faux
titre: "Racine de P et de P'"
notions: [racines-multiplicite]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [derivee-nulle-multiplicite-exacte]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P \in \mathbb{R}[X]$ non nul et $a \in \mathbb{R}$. Vrai ou faux : si $P(a) = P'(a) = 0$, alors $a$ est racine double de $P$.

## Indices
1. « Double » signifie multiplicité exactement $2$.
2. Essaie $P = X^3$ et $a = 0$.

## Étape clé
$P(a) = P'(a) = 0$ donne une multiplicité **au moins** $2$.

## Corrigé
**Faux.** Pour $P = X^3$ et $a = 0$ : $P(0) = 0$ et $P'(0) = 0$, mais $0$ est racine triple ($P''(0) = 0$, $P'''(0) = 6 \neq 0$).

Pour une racine exactement double, il faut ajouter $P''(a) \neq 0$.
