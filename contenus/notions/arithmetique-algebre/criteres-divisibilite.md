---
id: criteres-divisibilite
titre: "Critères de divisibilité"
domaine: arithmetique-algebre
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[divisibilite-division-euclidienne]]"]
ouvre_sur: []
voir_aussi: ["[[congruences]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $n \in \mathbb{N}$ d'écriture décimale $n = \sum_{k=0}^{p} a_k 10^k$, avec $a_k \in \llbracket 0, 9 \rrbracket$.

- **Par 2, 5, 10** : $n$ et son chiffre des unités $a_0$ ont le même reste modulo $2$, $5$ et $10$ (car $10 \equiv 0$ modulo chacun). Donc $2 \mid n \iff a_0$ pair, $5 \mid n \iff a_0 \in \{0, 5\}$.
- **Par 4 et 25** : $100 \equiv 0 \pmod 4$ et $\pmod{25}$, donc $n$ a le même reste que le nombre $\overline{a_1 a_0}$ formé par ses deux derniers chiffres.
- **Par 3 et 9** : $10 \equiv 1 \pmod 9$, donc $n \equiv \sum_{k=0}^{p} a_k \pmod 9$, et de même modulo $3$. Ainsi $9 \mid n$ si et seulement si $9$ divise la somme des chiffres.
- **Par 11** : $10 \equiv -1 \pmod{11}$, donc $n \equiv \sum_{k=0}^{p} (-1)^k a_k \pmod{11}$ (somme alternée des chiffres, en partant des unités).

Les démonstrations reposent sur les [[congruences]] ; la factorisation $10^k - 1 = 9 \times \overline{11\cdots1}$ permet de les faire sans ce langage.

## Exemples et contre-exemples

- $7\,182$ : somme des chiffres $18$, donc divisible par $9$ ; somme alternée $2 - 8 + 1 - 7 = -12$, non multiple de $11$, donc $11 \nmid 7\,182$.
- $1\,331 = 11^3$ : somme alternée $1 - 3 + 3 - 1 = 0$.
- Divisibilité par $6$ : il faut la divisibilité par $2$ **et** par $3$ (car $2$ et $3$ sont premiers entre eux). Par $12$, « par $2$ et par $6$ » ne suffit pas : $6$ est divisible par $2$ et par $6$ mais pas par $12$ ; il faut « par $3$ et par $4$ ».

## Erreurs classiques

- Prendre la somme des chiffres pour le reste modulo $9$ : elle lui est seulement congrue. Pour $58$, la somme vaut $13$, le reste est $4$.
- Appliquer le critère de $4$ au seul chiffre des unités ($14$ se termine par $4$ mais $4 \nmid 14$).
- Combiner deux critères dont les diviseurs ne sont pas premiers entre eux.

## À l'oral

Les critères par $2$, $3$, $5$, $9$, $10$ sont vus au cycle 3, sans démonstration ; le cycle 4 et la terminale (option mathématiques expertes) les justifient. Bac+5 : leçons 06 (multiples et diviseurs) et 08 (congruences, où la preuve par les congruences est un bon exemple d'usage).
