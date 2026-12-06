---
id: primitives-fractions-rationnelles-qcm-1
notions: [primitives-fractions-rationnelles]
geste: appliquer
difficulte: 1
duree: 2
confusions: [arctan-sans-coefficient, primitive-sans-derivee-interieure]
origine: lemme
relecture: a-relire
---

## Question
Quelle fonction est une primitive de $x \mapsto \dfrac{1}{x^2+4}$ sur $\mathbb{R}$ ?

## Choix
- [ ] $x \mapsto \arctan\dfrac{x}{2}$
  > Faux : sa dérivée est $\frac{1/2}{1+x^2/4} = \frac{2}{x^2+4}$, le double de la fonction voulue.
- [x] $x \mapsto \dfrac12\arctan\dfrac{x}{2}$
  > Juste : sa dérivée est $\frac12\cdot\frac{1/2}{1+x^2/4} = \frac{1}{4+x^2}$.
- [ ] $x \mapsto 2\arctan\dfrac{x}{2}$
  > Faux : sa dérivée est $\frac{4}{x^2+4}$. Le coefficient devant l'arc tangente est $\frac1\beta$ avec $\beta = 2$, pas $\beta$.
- [ ] $x \mapsto \ln(x^2+4)$
  > Faux : sa dérivée est $\frac{2x}{x^2+4}$. La règle $\frac{u'}{u}$ exige que le numérateur soit la dérivée du dénominateur.
