---
id: anneaux-corps-vf-1
type: vrai-faux
titre: "Un élément de carré nul"
notions: [anneaux-corps, anneaux-z-nz]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [simplifier-anneau-non-integre]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un anneau commutatif $A$, si $a^2 = 0$, alors $a = 0$.

## Indices
1. Dans quel type d'anneau est-ce vrai ?
2. Cherche dans $\mathbb{Z}/4\mathbb{Z}$.

## Étape clé
L'implication repose sur l'intégrité.

## Corrigé
**Faux.** Dans $\mathbb{Z}/4\mathbb{Z}$, qui est commutatif, $\bar 2^2 = \bar 4 = \bar 0$ et $\bar 2 \neq \bar 0$.

C'est vrai dans un anneau intègre ($a \times a = 0 \Rightarrow a = 0$), donc dans $\mathbb{Z}$, $\mathbb{R}$, $\mathbb{K}[X]$, ou $\mathbb{Z}/p\mathbb{Z}$ avec $p$ premier.
