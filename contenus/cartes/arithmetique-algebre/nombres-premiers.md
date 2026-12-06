---
notions: [nombres-premiers]
origine: lemme
relecture: a-relire
---

## Définis un nombre premier {#definition}
Un entier naturel $p$ est premier s'il a exactement deux diviseurs positifs, $1$ et $p$. Donc $1$ n'est pas premier et $2$ est le seul premier pair.

## Pourquoi tout entier $n \geq 2$ a-t-il un diviseur premier ? {#diviseur-premier}
Son plus petit diviseur $d \geq 2$ est premier : un diviseur $d'$ de $d$ avec $1 < d' < d$ diviserait $n$ et serait plus petit.

## Jusqu'où tester les diviseurs pour montrer que $n$ est premier ? {#test}
Les nombres premiers $p$ avec $p^2 \leq n$ : si $n = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq n$. Pour $49$, il faut tester $7$.

## Esquisse la preuve d'Euclide de l'infinité des nombres premiers {#euclide}
Si $p_1, \dots, p_k$ sont premiers, un diviseur premier $q$ de $N = p_1 \cdots p_k + 1$ n'est aucun des $p_i$ : sinon $q \mid N - p_1 \cdots p_k = 1$.

## Le nombre $2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1$ est-il premier ? {#contre-exemple-euclide}
Non : $30\,031 = 59 \times 509$. La preuve d'Euclide dit seulement que ses facteurs premiers sont nouveaux.

## Énonce le lemme d'Euclide {#lemme-euclide}
Si $p$ est premier et $p \mid ab$ ($a, b \in \mathbb{Z}$), alors $p \mid a$ ou $p \mid b$. Faux pour $p$ non premier : $6 \mid 4 \times 9$.
