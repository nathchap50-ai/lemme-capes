---
id: anneaux-z-nz-vf-1
type: vrai-faux
titre: "Racines carrées de 1 modulo 15"
notions: [anneaux-z-nz]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [simplifier-anneau-non-integre]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans $\mathbb{Z}/15\mathbb{Z}$, l'équation $x^2 = \bar 1$ a exactement deux solutions, $\bar 1$ et $\overline{14}$.

## Indices
1. $x^2 - \bar 1 = (x - \bar 1)(x + \bar 1)$ : peut-on conclure par « produit nul » ?
2. Teste les éléments de $\mathbb{Z}/15\mathbb{Z}$, ou pense à $\bar 4$.

## Étape clé
$\mathbb{Z}/15\mathbb{Z}$ n'est pas intègre : un produit peut être nul sans qu'aucun facteur le soit.

## Corrigé
**Faux.** $4^2 = 16 \equiv 1 \pmod{15}$ et $11^2 = 121 = 8 \times 15 + 1 \equiv 1$. Les solutions sont $\bar 1$, $\bar 4$, $\overline{11}$, $\overline{14}$ (on vérifie les autres classes une à une ; plus loin, le théorème chinois l'explique : $x^2 \equiv 1$ modulo $3$ et modulo $5$ donne $x \equiv \pm 1$ modulo chacun, soit $2 \times 2 = 4$ solutions).

La factorisation $(x - \bar 1)(x + \bar 1) = \bar 0$ n'entraîne pas $x = \pm \bar 1$ : avec $x = \bar 4$, on a $\bar 3 \times \bar 5 = \bar 0$.
