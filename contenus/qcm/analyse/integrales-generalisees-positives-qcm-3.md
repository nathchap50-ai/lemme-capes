---
id: integrales-generalisees-positives-qcm-3
notions: [integrales-generalisees-positives]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles intégrales convergent ?

## Choix
- [ ] $\displaystyle\int_0^1 \frac{\mathrm{d}t}{\sin t}$
  > Faux : $\frac{1}{\sin t} \sim \frac1t$ en $0^+$, fonctions positives, et $\int_0^1\frac{\mathrm{d}t}{t}$ diverge.
- [x] $\displaystyle\int_0^1 \frac{\sin t}{t^{3/2}}\,\mathrm{d}t$
  > Juste : $\frac{\sin t}{t^{3/2}} \sim \frac{1}{t^{1/2}}$ en $0^+$, et $\frac12 < 1$.
- [ ] $\displaystyle\int_0^1 \frac{1-\cos t}{t^3}\,\mathrm{d}t$
  > Faux : $1 - \cos t \sim \frac{t^2}{2}$ en $0$, donc l'intégrande est équivalent à $\frac{1}{2t}$, positif : divergence.
- [x] $\displaystyle\int_1^{+\infty} \frac{\ln t}{t^2}\,\mathrm{d}t$
  > Juste : $t^{3/2}\cdot\frac{\ln t}{t^2} = \frac{\ln t}{\sqrt t} \to 0$, donc l'intégrande est $o\left(\frac{1}{t^{3/2}}\right)$, et $\frac32 > 1$.
