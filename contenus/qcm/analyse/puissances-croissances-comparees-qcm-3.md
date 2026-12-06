---
id: puissances-croissances-comparees-qcm-3
notions: [puissances-croissances-comparees]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On prolonge $f : x \mapsto x^\alpha$ ($\alpha > 0$) en $0$ par $f(0) = 0$. Pour quelles valeurs de $\alpha$ la fonction prolongée est-elle dérivable en $0$ ?

## Choix
- [ ] Pour tout $\alpha > 0$.
  > Faux : pour $\alpha = \frac12$, $\frac{f(x) - f(0)}{x} = \frac{1}{\sqrt x} \to +\infty$.
- [x] Pour $\alpha \geq 1$.
  > Juste : le taux d'accroissement en $0$ vaut $x^{\alpha - 1}$, qui a une limite finie en $0^+$ si et seulement si $\alpha \geq 1$ (limite $1$ pour $\alpha = 1$, $0$ pour $\alpha > 1$).
- [ ] Pour $\alpha > 1$ seulement.
  > Faux : $\alpha = 1$ convient aussi, $f(x) = x$.
- [ ] Pour $\alpha$ entier seulement.
  > Faux : $\alpha = \frac32$ convient, le taux $\sqrt x$ tend vers $0$.
