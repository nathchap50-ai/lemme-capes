---
id: criteres-divisibilite-demo-1
type: demonstration
titre: "Démontrer le critère de divisibilité par 11"
notions: [criteres-divisibilite, congruences]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \in \mathbb{N}$ d'écriture décimale $n = \sum_{k=0}^{p} a_k 10^k$, avec $a_k \in \llbracket 0, 9 \rrbracket$. Montre que $n \equiv \sum_{k=0}^{p} (-1)^k a_k \pmod{11}$, puis en déduire un critère de divisibilité par $11$.

## Indices
1. À quoi $10$ est-il congru modulo $11$ ?
2. Utilise la compatibilité des congruences avec les puissances, les produits et les sommes.

## Étape clé
$10 \equiv -1 \pmod{11}$, donc $10^k \equiv (-1)^k \pmod{11}$.

## Corrigé
On a $10 = 11 - 1 \equiv -1 \pmod{11}$. Par compatibilité avec les puissances, $10^k \equiv (-1)^k \pmod{11}$ pour tout $k \in \mathbb{N}$ ; par compatibilité avec le produit, $a_k 10^k \equiv (-1)^k a_k$ ; par compatibilité avec la somme,
$$
n = \sum_{k=0}^{p} a_k 10^k \equiv \sum_{k=0}^{p} (-1)^k a_k \pmod{11}.
$$
**Critère.** $11 \mid n$ si et seulement si $11$ divise la somme alternée $a_0 - a_1 + a_2 - \cdots$ (deux nombres congrus modulo $11$ sont simultanément multiples de $11$ ou non).

Exemple : $918\,082$ : $2 - 8 + 0 - 8 + 1 - 9 = -22$, multiple de $11$ ; en effet $918\,082 = 11 \times 83\,462$.

## Erreurs fréquentes
- Commencer la somme alternée par le chiffre de gauche : le signe global peut changer, ce qui ne gêne pas pour tester la divisibilité, mais donne un reste faux.
