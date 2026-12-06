---
id: continuite-uniforme-qcm-1
notions: [continuite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [continue-donc-uniformement-continue]
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions sont uniformément continues sur l'intervalle indiqué ?

## Choix
- [x] $x \mapsto x^2$ sur $[0, 10]$.
  > Oui : continue sur un segment, donc uniformément continue par le théorème de Heine. (Elle est même $20$-lipschitzienne sur ce segment.)
- [ ] $x \mapsto x^2$ sur $\mathbb{R}$.
  > Non : avec $x_n = n + \frac1n$ et $y_n = n$, $x_n - y_n \to 0$ mais $x_n^2 - y_n^2 \geq 2$.
- [x] $x \mapsto \sqrt{x}$ sur $[0,+\infty[$.
  > Oui : $|\sqrt x - \sqrt y| \leq \sqrt{|x-y|}$, donc $\eta = \varepsilon^2$ convient. Elle n'est pourtant pas lipschitzienne.
- [ ] $x \mapsto \frac{1}{x}$ sur $]0,1]$.
  > Non : avec $x_n = \frac1n$ et $y_n = \frac{1}{n+1}$, $x_n - y_n \to 0$ et $\frac{1}{y_n} - \frac{1}{x_n} = 1$.
- [x] $\sin$ sur $\mathbb{R}$.
  > Oui : $|\sin x - \sin y| \leq |x - y|$ (inégalité des accroissements finis, $|\cos| \leq 1$), donc $\sin$ est $1$-lipschitzienne.
