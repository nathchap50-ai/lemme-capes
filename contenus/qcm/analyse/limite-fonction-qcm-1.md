---
id: limite-fonction-qcm-1
notions: [limite-fonction]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\lim_{x \to +\infty} \left(\sqrt{x^2 + 3x} - x\right)$ ?

## Choix
- [ ] $0$, car $\sqrt{x^2 + 3x}$ « se comporte comme » $x$.
  > Faux : c'est une forme $\infty - \infty$ ; l'équivalence $\sqrt{x^2 + 3x} \sim x$ ne permet pas de soustraire.
- [x] $\frac{3}{2}$
  > Juste : $\sqrt{x^2 + 3x} - x = \frac{3x}{\sqrt{x^2 + 3x} + x} = \frac{3}{\sqrt{1 + 3/x} + 1} \to \frac{3}{2}$ (pour $x > 0$).
- [ ] $3$
  > Faux : on a oublié le dénominateur $\sqrt{1 + 3/x} + 1 \to 2$.
- [ ] $+\infty$
  > Faux : les deux termes tendent vers $+\infty$ mais leur différence reste bornée.
