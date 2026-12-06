---
id: polynomes-generalites-qcm-2
notions: [polynomes-generalites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [degre-somme-max]
origine: lemme
relecture: a-relire
---

## Question
Pour $P, Q \in \mathbb{R}[X]$, quelles affirmations sont toujours vraies ?

## Choix
- [x] $\deg(PQ) = \deg P + \deg Q$
  > Juste, avec la convention $\deg 0 = -\infty$ : le coefficient dominant de $PQ$ est le produit des coefficients dominants, non nul car $\mathbb{R}$ est intègre.
- [ ] $\deg(P + Q) = \max(\deg P, \deg Q)$
  > Faux : $P = X^2 + 1$ et $Q = -X^2$ donnent $\deg(P + Q) = 0$.
- [x] Si $PQ = 0$, alors $P = 0$ ou $Q = 0$.
  > Juste : sinon $\deg(PQ) = \deg P + \deg Q \geq 0$.
- [ ] $\deg(P \circ Q) = \deg P \times \deg Q$
  > Faux si $Q$ est constant : $P = X - 1$ et $Q = 1$ donnent $P \circ Q = 0$, de degré $-\infty$, alors que $\deg P \times \deg Q = 0$. La formule est vraie pour $P \neq 0$ et $Q$ non constant.
