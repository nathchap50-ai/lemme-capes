---
id: anneaux-z-nz-qcm-3
notions: [anneaux-z-nz]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: [simplifier-anneau-non-integre]
origine: lemme
relecture: a-relire
---

## Question
Combien l'équation $x^2 = x$ a-t-elle de solutions dans $\mathbb{Z}/6\mathbb{Z}$ ?

## Choix
- [ ] $2$ : $\bar 0$ et $\bar 1$
  > Faux : ce raisonnement suppose que $x(x - \bar 1) = \bar 0$ entraîne $x = \bar 0$ ou $x = \bar 1$, ce qui exige un anneau intègre.
- [x] $4$ : $\bar 0$, $\bar 1$, $\bar 3$, $\bar 4$
  > Juste : $3^2 = 9 \equiv 3$ et $4^2 = 16 \equiv 4 \pmod 6$ ; on vérifie que $\bar 2$ et $\bar 5$ ne conviennent pas ($4$ et $25 \equiv 1$).
- [ ] $1$ : $\bar 1$
  > Faux : $\bar 0$ convient toujours.
- [ ] $6$ : tous les éléments
  > Faux : $\bar 2^2 = \bar 4 \neq \bar 2$.
