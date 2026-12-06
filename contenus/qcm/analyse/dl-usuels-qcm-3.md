---
id: dl-usuels-qcm-3
notions: [dl-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles écritures sont des développements limités corrects en $0$ ?

## Choix
- [x] $\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} + o(x^5)$.
  > Juste : $\cos$ est paire, le coefficient de $x^5$ est nul, donc la partie régulière d'ordre $4$ est aussi celle d'ordre $5$.
- [ ] $\operatorname{sh} x = x - \dfrac{x^3}{6} + o(x^4)$.
  > Faux : pas d'alternance de signes pour $\operatorname{sh}$ : $\operatorname{sh} x = x + \frac{x^3}{6} + o(x^4)$.
- [x] $\arctan x = x - \dfrac{x^3}{3} + o(x^4)$.
  > Juste : on intègre $\frac{1}{1+x^2} = 1 - x^2 + o(x^3)$.
- [ ] $\ln x = (x - 1) - \dfrac{(x-1)^2}{2} + o(x^2)$.
  > Faux : ce développement est en $1$, et le reste doit être $o\bigl((x-1)^2\bigr)$. En $0$, $\ln$ n'a pas de DL.
