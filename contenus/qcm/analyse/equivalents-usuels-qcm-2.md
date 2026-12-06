---
id: equivalents-usuels-qcm-2
notions: [equivalents-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [equivalent-usuel-hors-de-zero, composer-un-equivalent]
origine: lemme
relecture: a-relire
---

## Question
Quelles relations sont vraies quand $n \to +\infty$ ?

## Choix
- [x] $\sin\dfrac{1}{n} \sim \dfrac1n$.
  > Juste : $\frac1n \to 0$ et $\frac1n \neq 0$, on peut substituer dans $\sin x \sim x$.
- [ ] $\sin n \sim n$.
  > Faux : $\left|\frac{\sin n}{n}\right| \leq \frac1n$, donc le quotient tend vers $0$. L'équivalent $\sin x \sim x$ n'est valable qu'en $0$.
- [x] $\ln\left(1 + \dfrac{1}{n^2}\right) \sim \dfrac{1}{n^2}$.
  > Juste : substitution de $\frac{1}{n^2} \to 0$ dans $\ln(1+x) \sim x$.
- [ ] $e^{n + \sqrt n} \sim e^n$.
  > Faux : $n + \sqrt n \sim n$, mais le quotient vaut $e^{\sqrt n} \to +\infty$. Il faudrait que la différence des exposants tende vers $0$.
