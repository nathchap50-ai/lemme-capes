---
id: isometries-espace-qcm-1
notions: [isometries-espace]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [retournement-pris-pour-reflexion]
origine: lemme
relecture: a-relire
---

## Question
Dans une base orthonormée directe de l'espace, on considère $A=\mathrm{diag}(1,-1,-1)$. Quelles affirmations sont vraies ?

## Choix
- [x] $A$ est la matrice d'une rotation.
  > Juste : $A$ est orthogonale de déterminant $1$.
- [x] C'est le retournement d'axe $\mathbb{R}e_1$, rotation d'angle $\pi$.
  > Juste : l'axe est $\ker(A-I_3)=\mathbb{R}e_1$ et $\cos\theta=\frac{\mathrm{tr}A-1}{2}=-1$.
- [ ] C'est une réflexion, car c'est une symétrie orthogonale.
  > Faux : c'est la symétrie orthogonale par rapport à une droite ; une réflexion est une symétrie par rapport à un plan, de déterminant $-1$.
- [ ] $-I_3$ est une réflexion.
  > Faux : elle est indirecte, mais n'a aucun vecteur fixe non nul ; c'est une anti-rotation.
