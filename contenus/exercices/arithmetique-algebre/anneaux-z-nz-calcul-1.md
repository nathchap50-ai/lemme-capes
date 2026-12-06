---
id: anneaux-z-nz-calcul-1
type: calcul
titre: "Une congruence linéaire non inversible"
notions: [anneaux-z-nz, congruences]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [simplifier-congruence]
reponse: 'x \equiv 4 \pmod 5'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{Z}$ l'équation $9x \equiv 6 \pmod{15}$.

## Indices
1. $\bar 9$ est-il inversible dans $\mathbb{Z}/15\mathbb{Z}$ ?
2. Traduis la congruence : $15 \mid 9x - 6$. Que peut-on diviser par $3$ ?
3. Résous ensuite $3x \equiv 2 \pmod 5$.

## Étape clé
Diviser **en même temps** le coefficient, le second membre et le module par $\operatorname{pgcd}(9, 15) = 3$ : $15 \mid 9x - 6 \iff 5 \mid 3x - 2$.

## Corrigé
$\operatorname{pgcd}(9, 15) = 3$ : $\bar 9$ n'est pas inversible modulo $15$, on ne peut pas simplement multiplier par un inverse. Pour $x \in \mathbb{Z}$ :
$$
9x \equiv 6 \pmod{15} \iff 15 \mid 3(3x - 2) \iff 5 \mid 3x - 2 \iff 3x \equiv 2 \pmod 5.
$$
(La deuxième équivalence : $15k = 3(3x - 2) \iff 5k = 3x - 2$.)

Modulo $5$, l'inverse de $3$ est $2$ ($3 \times 2 = 6 \equiv 1$). Donc $3x \equiv 2 \iff x \equiv 4 \pmod 5$.

Les solutions sont les $x \equiv 4 \pmod 5$, soit, modulo $15$, $x \equiv 4$, $9$ ou $14$. Contrôle : $9 \times 4 = 36 \equiv 6$, $9 \times 9 = 81 \equiv 6$, $9 \times 14 = 126 \equiv 6 \pmod{15}$.

## Erreurs fréquentes
- Simplifier par $3$ sans diviser le module : on obtiendrait $3x \equiv 2 \pmod{15}$, qui n'a aucune solution.
- Ne donner qu'une solution modulo $15$ au lieu de trois.
