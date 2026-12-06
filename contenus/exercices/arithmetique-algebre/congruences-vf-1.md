---
id: congruences-vf-1
type: vrai-faux
titre: "Sommes de trois carrés modulo 8"
notions: [congruences]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : aucun entier congru à $7$ modulo $8$ n'est somme de trois carrés d'entiers.

## Indices
1. Détermine les restes possibles d'un carré modulo $8$.
2. Fais la liste des sommes de trois de ces restes, modulo $8$.

## Étape clé
Réduire un problème sur tous les entiers à un nombre fini de cas : les carrés modulo $8$ valent $0$, $1$ ou $4$.

## Corrigé
**Vrai.** Pour $n \equiv 0, 1, \dots, 7 \pmod 8$, on a $n^2 \equiv 0, 1, 4, 1, 0, 1, 4, 1$. Un carré est donc congru à $0$, $1$ ou $4$ modulo $8$.

Les sommes de trois éléments de $\{0, 1, 4\}$ sont, à l'ordre près :
$$
0, 1, 2, 3, 4, 5, 6, 8, 9, 12
$$
($0+0+0$, $0+0+1$, $0+1+1$, $1+1+1$, $0+0+4$, $0+1+4$, $1+1+4$, $0+4+4$, $1+4+4$, $4+4+4$), c'est-à-dire, modulo $8$ : $0, 1, 2, 3, 4, 5, 6, 0, 1, 4$. La valeur $7$ n'apparaît jamais. Par exemple, $7$, $15$ et $23$ ne sont pas sommes de trois carrés.
