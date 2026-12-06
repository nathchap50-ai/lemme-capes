---
id: integrales-generalisees-qcm-2
notions: [integrales-generalisees]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [faussement-impropre-borne-infinie]
origine: lemme
relecture: a-relire
---

## Question
Parmi les intégrales suivantes, lesquelles convergent ?

## Choix
- [x] $\displaystyle\int_0^1 \ln t\,\mathrm{d}t$
  > Juste : $\int_x^1 \ln t\,\mathrm{d}t = -1 - x\ln x + x \to -1$ quand $x \to 0^+$.
- [x] $\displaystyle\int_0^1 \frac{\mathrm{d}t}{\sqrt t}$
  > Juste : c'est une intégrale de Riemann en $0$ avec $\alpha = \frac12 < 1$ ; elle vaut $\bigl[2\sqrt t\bigr]_0^1 = 2$.
- [ ] $\displaystyle\int_1^{+\infty} \frac{\mathrm{d}t}{\sqrt t}$
  > Faux : $\int_1^x \frac{\mathrm{d}t}{\sqrt t} = 2\sqrt x - 2 \to +\infty$. Le fait que $\frac{1}{\sqrt t} \to 0$ ne suffit pas.
- [x] $\displaystyle\int_0^1 \frac{\sin t}{t}\,\mathrm{d}t$
  > Juste : l'intégrande tend vers $1$ en $0$, borne finie : l'intégrale est faussement impropre.
- [ ] $\displaystyle\int_0^{\pi/2} \tan t\,\mathrm{d}t$
  > Faux : $\int_0^x \tan t\,\mathrm{d}t = -\ln(\cos x) \to +\infty$ quand $x \to \frac\pi2^-$.
