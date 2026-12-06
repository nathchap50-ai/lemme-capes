---
id: theoreme-fondamental-analyse-qcm-2
notions: [theoreme-fondamental-analyse]
geste: appliquer
difficulte: 1
duree: 2
confusions: [primitive-sans-derivee-interieure]
origine: lemme
relecture: a-relire
---

## Question
Soit $G(x)=\displaystyle\int_0^{x^2}\cos t\,\mathrm{d}t$ pour $x\in\mathbb{R}$. Que vaut $G'(x)$ ?

## Choix
- [ ] $\cos(x^2)$
  > Faux : on a oublié la dérivée de la borne $x\mapsto x^2$. C'est la dérivée de $x\mapsto\int_0^x\cos t\,\mathrm{d}t$ évaluée en $x^2$, pas celle de $G$.
- [x] $2x\cos(x^2)$
  > Juste : $G(x)=F(x^2)$ avec $F=\sin$ primitive de $\cos$ ; $G'(x)=2xF'(x^2)=2x\cos(x^2)$.
- [ ] $\sin(x^2)$
  > Faux : c'est $G(x)$ lui-même, puisque $G(x)=\sin(x^2)-\sin0$.
- [ ] $2x\sin(x^2)$
  > Faux : on a dérivé la borne mais remplacé $\cos$ par sa primitive.
