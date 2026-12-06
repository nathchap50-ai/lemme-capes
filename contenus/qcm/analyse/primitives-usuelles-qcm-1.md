---
id: primitives-usuelles-qcm-1
notions: [primitives-usuelles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [primitive-sans-derivee-interieure]
origine: lemme
relecture: a-relire
---

## Question
Laquelle de ces fonctions est une primitive de $x\mapsto\sin^2x$ sur $\mathbb{R}$ ?

## Choix
- [ ] $x\mapsto\frac{\sin^3x}3$
  > Faux : sa dérivée est $\sin^2x\cos x$. La règle $u'u^2\to\frac{u^3}3$ demande le facteur $u'=\cos$.
- [x] $x\mapsto\frac x2-\frac{\sin2x}4$
  > Juste : sa dérivée est $\frac12-\frac{\cos2x}2=\sin^2x$ (linéarisation).
- [ ] $x\mapsto-\frac{\cos^2x}2$
  > Faux : sa dérivée est $\cos x\sin x$.
- [ ] $x\mapsto\frac x2+\frac{\sin2x}4$
  > Faux : c'est une primitive de $\cos^2$, de dérivée $\frac12+\frac{\cos2x}2$.
