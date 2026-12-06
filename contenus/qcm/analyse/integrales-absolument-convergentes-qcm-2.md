---
id: integrales-absolument-convergentes-qcm-2
notions: [integrales-absolument-convergentes]
geste: appliquer
difficulte: 2
duree: 3
confusions: [comparaison-integrale-sans-signe]
origine: lemme
relecture: a-relire
---

## Question
Quelles intégrales sont **absolument** convergentes ?

## Choix
- [x] $\displaystyle\int_1^{+\infty}\frac{\cos t}{t^2}\,\mathrm{d}t$
  > Juste : $\left\lvert\frac{\cos t}{t^2}\right\rvert \leq \frac{1}{t^2}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t^2}$ converge.
- [ ] $\displaystyle\int_1^{+\infty}\frac{\cos t}{\sqrt t}\,\mathrm{d}t$
  > Faux : elle converge (par parties), mais $\frac{\lvert\cos t\rvert}{\sqrt t} \geq \frac{\cos^2 t}{\sqrt t} = \frac{1 + \cos 2t}{2\sqrt t}$, d'intégrale divergente.
- [x] $\displaystyle\int_0^{+\infty} e^{-t}\sin(t^2)\,\mathrm{d}t$
  > Juste : $\lvert e^{-t}\sin(t^2)\rvert \leq e^{-t}$, d'intégrale convergente sur $[0,+\infty[$.
- [ ] $\displaystyle\int_1^{+\infty}\frac{-1}{t}\,\mathrm{d}t$, puisque $\frac{-1}{t} \leq \frac{1}{t^2}$.
  > Faux : la majoration ne porte pas sur la valeur absolue ; $\left\lvert\frac{-1}{t}\right\rvert = \frac1t$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t}$ diverge.
