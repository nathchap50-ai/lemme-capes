---
id: limite-de-la-derivee-qcm-2
notions: [limite-de-la-derivee]
geste: rappeler
difficulte: 2
duree: 2
confusions: [derivable-donc-c1]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x) = x^2\sin\frac1x$ pour $x \neq 0$ et $f(0) = 0$. Quelles affirmations sont justes ?

## Choix
- [x] $f$ est dérivable en $0$ et $f'(0) = 0$.
  > Juste : $\left|\frac{f(x) - f(0)}{x}\right| = \left|x \sin\frac1x\right| \leq |x| \to 0$.
- [ ] $f$ n'est pas dérivable en $0$ car $f'$ n'a pas de limite en $0$.
  > Faux : le théorème de la limite de la dérivée est une condition suffisante. Quand $f'$ n'a pas de limite, on revient au taux d'accroissement.
- [x] $f'$ n'a pas de limite en $0$.
  > Juste : $f'(x) = 2x\sin\frac1x - \cos\frac1x$ ; en $x = \frac{1}{2k\pi}$ elle vaut $-1$, en $x = \frac{1}{(2k+1)\pi}$ elle vaut $1$.
- [ ] $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$.
  > Faux : $f'$ existe partout mais n'est pas continue en $0$.
