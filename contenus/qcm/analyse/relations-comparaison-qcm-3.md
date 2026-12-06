---
id: relations-comparaison-qcm-3
notions: [relations-comparaison]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [o-un-egal-zero, equivalent-a-zero]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite réelle telle que $u_n = o(1)$. Que peux-tu affirmer ?

## Choix
- [x] $u_n \to 0$.
  > Juste : $u_n = \varepsilon_n \times 1$ à partir d'un certain rang, avec $\varepsilon_n \to 0$. C'est exactement la définition de $o(1)$.
- [ ] $u_n \sim 0$.
  > Faux : $u_n \sim 0$ voudrait dire que $u_n$ est nul à partir d'un certain rang ; $u_n = \frac1n$ est un $o(1)$ qui ne s'annule jamais.
- [ ] $(1 + u_n)^n \to 1$.
  > Faux : avec $u_n = \frac1n$, $(1 + \frac1n)^n = e^{n \ln(1 + 1/n)} \to e$. Un $o(1)$ n'est pas nul, et l'exposant $n$ amplifie l'écart.
- [ ] $n u_n \to 0$.
  > Faux : $u_n = \frac1n$ donne $n u_n = 1$. Il faudrait $u_n = o\!\left(\frac1n\right)$.
