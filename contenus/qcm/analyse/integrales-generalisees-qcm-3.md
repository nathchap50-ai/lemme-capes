---
id: integrales-generalisees-qcm-3
notions: [integrales-generalisees]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [suite-integrales-integrale-impropre]
origine: lemme
relecture: a-relire
---

## Question
Pour $n \in \mathbb{N}$, on pose $I_n = \displaystyle\int_0^1 \frac{t^n}{1+t^2}\,\mathrm{d}t$. Quelles affirmations sont justes ?

## Choix
- [ ] Pour étudier la suite $(I_n)$, il faut d'abord établir la convergence de l'intégrale généralisée $I_n$.
  > Faux : pour chaque $n$, la fonction intégrée est continue sur le segment $[0,1]$, donc $I_n$ est une intégrale ordinaire. La limite porte sur $n$, pas sur une borne.
- [x] La suite $(I_n)$ converge vers $0$.
  > Juste : $0 \leq \frac{t^n}{1+t^2} \leq t^n$ sur $[0,1]$, donc $0 \leq I_n \leq \frac{1}{n+1}$, et le théorème des gendarmes conclut.
- [x] $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}t}{1+t^2}$ converge et vaut $\frac\pi2$.
  > Juste : $\int_0^x \frac{\mathrm{d}t}{1+t^2} = \arctan x \to \frac\pi2$.
- [ ] $\displaystyle\int_0^{+\infty}\frac{t}{1+t^2}\,\mathrm{d}t$ converge.
  > Faux : $\int_0^x \frac{t}{1+t^2}\,\mathrm{d}t = \frac12\ln(1+x^2) \to +\infty$.
