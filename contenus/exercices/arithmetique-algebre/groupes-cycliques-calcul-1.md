---
id: groupes-cycliques-calcul-1
type: calcul
titre: "Les sous-groupes de Z/12Z"
notions: [groupes-cycliques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '6'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Quel est l'ordre de $\bar 8$ dans $(\mathbb{Z}/12\mathbb{Z}, +)$ ? Et celui de $\bar 9$ ?
2. Combien $(\mathbb{Z}/12\mathbb{Z}, +)$ a-t-il de sous-groupes ? Décris-les par un générateur.

## Indices
1. L'ordre de $\bar k$ est $12 / \operatorname{pgcd}(k, 12)$.
2. Il y a un sous-groupe par diviseur de $12$.
3. Le sous-groupe de cardinal $d$ est engendré par $\overline{12/d}$.

## Étape clé
Associer à chaque diviseur $d$ de $12$ le sous-groupe $\langle \overline{12/d} \rangle$.

## Corrigé
1. $\operatorname{pgcd}(8, 12) = 4$ : $\bar 8$ est d'ordre $3$ ($\bar 8, \overline{16} = \bar 4, \overline{12} = \bar 0$). $\operatorname{pgcd}(9, 12) = 3$ : $\bar 9$ est d'ordre $4$.

2. Les diviseurs de $12$ sont $1, 2, 3, 4, 6, 12$ : il y a $6$ sous-groupes, un par diviseur.

| cardinal | générateur | éléments |
|---|---|---|
| $1$ | $\bar 0$ | $\{\bar 0\}$ |
| $2$ | $\bar 6$ | $\{\bar 0, \bar 6\}$ |
| $3$ | $\bar 4$ | $\{\bar 0, \bar 4, \bar 8\}$ |
| $4$ | $\bar 3$ | $\{\bar 0, \bar 3, \bar 6, \bar 9\}$ |
| $6$ | $\bar 2$ | classes paires |
| $12$ | $\bar 1$ | tout le groupe |

Par exemple $\langle \bar 8 \rangle = \langle \bar 4 \rangle$ et $\langle \bar 9 \rangle = \langle \bar 3 \rangle$ : des générateurs différents donnent le même sous-groupe.
