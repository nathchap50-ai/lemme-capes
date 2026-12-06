---
id: relations-comparaison-qcm-2
notions: [relations-comparaison]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles relations sont vraies **quand $x \to 0$** ?

## Choix
- [x] $x^2 = o(x)$.
  > Juste : $\frac{x^2}{x} = x \to 0$.
- [ ] $x = o(x^2)$.
  > Faux en $0$ : $\frac{x}{x^2} = \frac1x$ ne tend pas vers $0$. Cette relation est vraie quand $x \to +\infty$ ; le point de comparaison fait partie de l'énoncé.
- [ ] $x + 1 \sim x$.
  > Faux en $0$ : $\frac{x}{x+1} \to 0$. En $0$, $x + 1 \sim 1$. L'équivalence $x + 1 \sim x$ est vraie en $+\infty$.
- [x] $x + x^2 \sim x$.
  > Juste : $\frac{x + x^2}{x} = 1 + x \to 1$. En $0$, un polynôme est équivalent à son terme de plus bas degré.
