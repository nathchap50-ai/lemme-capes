---
id: limite-fonction-qcm-3
notions: [limite-fonction]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions admettent une limite en $0$ ?

## Choix
- [x] $x \mapsto x\sin\frac{1}{x}$, sur $\mathbb{R}^*$
  > Juste : $\left|x \sin\frac{1}{x}\right| \leq |x| \to 0$, donc la limite est $0$ par encadrement.
- [ ] $x \mapsto \sin\frac{1}{x}$, sur $\mathbb{R}^*$
  > Faux : pour $x_n = \frac{1}{2n\pi}$ la fonction vaut $0$, pour $y_n = \frac{1}{2n\pi + \pi/2}$ elle vaut $1$ ; les deux suites tendent vers $0$.
- [ ] $x \mapsto \frac{|x|}{x}$, sur $\mathbb{R}^*$
  > Faux : la limite à droite vaut $1$ et la limite à gauche $-1$.
- [x] $x \mapsto \frac{e^{x} - 1}{x}$, sur $\mathbb{R}^*$
  > Juste : c'est le taux d'accroissement de $\exp$ en $0$, qui tend vers $\exp'(0) = 1$.
