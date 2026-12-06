---
id: edo-ordre-2-coefficients-constants-qcm-1
notions: [edo-ordre-2-coefficients-constants]
geste: appliquer
difficulte: 1
duree: 2
confusions: [racine-double-sans-facteur-x]
origine: lemme
relecture: a-relire
---

## Question
Quelles sont les solutions réelles sur $\mathbb{R}$ de $y'' + 4y' + 4y = 0$ ?

## Choix
- [x] $x \mapsto (\lambda x + \mu)e^{-2x}$, $(\lambda,\mu) \in \mathbb{R}^2$
  > Juste : $r^2 + 4r + 4 = (r+2)^2$, racine double $-2$.
- [ ] $x \mapsto \lambda e^{-2x}$, $\lambda \in \mathbb{R}$
  > Faux : ce n'est qu'une droite, alors que l'ensemble des solutions est un plan. Il manque $x \mapsto xe^{-2x}$.
- [ ] $x \mapsto \lambda e^{-2x} + \mu e^{2x}$, $(\lambda,\mu) \in \mathbb{R}^2$
  > Faux : $2$ n'est pas racine de $r^2 + 4r + 4$ ; $x \mapsto e^{2x}$ donne $4 + 8 + 4 = 16 \neq 0$ en facteur de $e^{2x}$.
- [ ] $x \mapsto (\lambda x + \mu)e^{2x}$, $(\lambda,\mu) \in \mathbb{R}^2$
  > Faux : erreur de signe sur la racine, qui vaut $-\frac{b}{2a} = -2$.
