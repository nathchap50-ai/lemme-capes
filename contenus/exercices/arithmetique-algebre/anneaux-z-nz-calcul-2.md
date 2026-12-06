---
id: anneaux-z-nz-calcul-2
type: calcul
titre: "Déchiffrer un chiffrement affine"
notions: [anneaux-z-nz, theoreme-bezout]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\bar x = \overline{17}'
origine: lemme
relecture: a-relire
---

## Énoncé
On code chaque lettre par son rang $x \in \llbracket 0, 25 \rrbracket$ (A = 0, …, Z = 25), puis on la chiffre par $y \equiv 11x + 8 \pmod{26}$.

1. Calcule l'inverse de $\overline{11}$ dans $\mathbb{Z}/26\mathbb{Z}$.
2. Quelle lettre a pour chiffré $y = 13$ ?

## Indices
1. Algorithme d'Euclide étendu pour $26$ et $11$.
2. $11x + 8 \equiv 13$ équivaut à $11x \equiv 5 \pmod{26}$.
3. Multiplie par l'inverse de $11$.

## Étape clé
L'inversibilité de $\overline{11}$ (car $\operatorname{pgcd}(11, 26) = 1$) rend le chiffrement injectif, donc déchiffrable.

## Corrigé
1. $26 = 2 \times 11 + 4$, $11 = 2 \times 4 + 3$, $4 = 1 \times 3 + 1$. En remontant :
$$
1 = 4 - 3 = 4 - (11 - 2 \times 4) = 3 \times 4 - 11 = 3(26 - 2 \times 11) - 11 = 3 \times 26 - 7 \times 11.
$$
Donc $\overline{11}^{-1} = \overline{-7} = \overline{19}$. Contrôle : $11 \times 19 = 209 = 8 \times 26 + 1$.

2. $11x + 8 \equiv 13 \pmod{26} \iff 11x \equiv 5 \iff x \equiv 19 \times 5 = 95 \equiv 95 - 78 = 17 \pmod{26}$.

La lettre de rang $17$ est R. Contrôle : $11 \times 17 + 8 = 195 = 7 \times 26 + 13$.

## Erreurs fréquentes
- Prendre $\overline{-11}$ ou $\overline{15}$ (opposé, ou inverse d'un autre nombre) pour l'inverse de $\overline{11}$.
- Oublier de soustraire $8$ avant d'inverser.
