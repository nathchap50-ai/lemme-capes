---
id: integrales-generalisees-qcm-1
notions: [integrales-generalisees]
geste: rappeler
difficulte: 1
duree: 2
confusions: [riemann-zero-infini-meme-condition]
origine: lemme
relecture: a-relire
---

## Question
Pour quelles valeurs du réel $\alpha$ l'intégrale $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$ converge-t-elle ?

## Choix
- [ ] Pour $\alpha > 1$.
  > Faux : la partie $\int_1^{+\infty}$ converge alors, mais $\int_0^1 \frac{\mathrm{d}t}{t^\alpha}$ diverge pour $\alpha \geq 1$.
- [ ] Pour $\alpha < 1$.
  > Faux : $\int_0^1$ converge, mais $\int_1^{+\infty}\frac{\mathrm{d}t}{t^\alpha}$ diverge pour $\alpha \leq 1$.
- [ ] Pour $\alpha = 1$.
  > Faux : $\int_x^1\frac{\mathrm{d}t}{t} = -\ln x$ et $\int_1^x\frac{\mathrm{d}t}{t} = \ln x$ tendent vers $+\infty$ ; les deux morceaux divergent.
- [x] Pour aucune valeur de $\alpha$.
  > Juste : il faudrait à la fois $\alpha < 1$ (en $0$) et $\alpha > 1$ (en $+\infty$). Les deux bornes sont impropres et s'étudient séparément.
