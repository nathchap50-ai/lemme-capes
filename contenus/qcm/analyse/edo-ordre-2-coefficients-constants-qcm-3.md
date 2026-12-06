---
id: edo-ordre-2-coefficients-constants-qcm-3
notions: [edo-ordre-2-coefficients-constants]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est l'ensemble des solutions **réelles** sur $\mathbb{R}$ de $y'' + 2y' + 5y = 0$ ?

## Choix
- [x] Les $x \mapsto e^{-x}\bigl(\lambda\cos 2x + \mu\sin 2x\bigr)$, $(\lambda,\mu) \in \mathbb{R}^2$.
  > Juste : $\Delta = 4 - 20 = -16$, racines $-1 \pm 2i$ ; partie réelle $-1$, partie imaginaire $2$.
- [ ] Les $x \mapsto \lambda e^{(-1+2i)x} + \mu e^{(-1-2i)x}$, $(\lambda,\mu) \in \mathbb{R}^2$.
  > Faux : cette fonction vaut $e^{-x}\bigl((\lambda+\mu)\cos 2x + i(\lambda - \mu)\sin 2x\bigr)$, qui n'est réelle que si $\lambda = \mu$. On n'obtient qu'une droite de solutions réelles.
- [ ] Les $x \mapsto e^{2x}\bigl(\lambda\cos x + \mu\sin x\bigr)$, $(\lambda,\mu) \in \mathbb{R}^2$.
  > Faux : rôles inversés. L'exponentielle porte la partie réelle des racines, les fonctions trigonométriques la partie imaginaire.
- [ ] Les $x \mapsto e^{x}\bigl(\lambda\cos 2x + \mu\sin 2x\bigr)$, $(\lambda,\mu) \in \mathbb{R}^2$.
  > Faux : la partie réelle des racines est $-\frac{b}{2a} = -1$.
