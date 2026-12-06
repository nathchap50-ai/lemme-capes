---
id: developpements-serie-entiere-qcm-1
notions: [developpements-serie-entiere]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quel est le développement en série entière de $\arctan x$ sur $]-1,1[$ ?

## Choix
- [x] $\displaystyle\sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n+1}$
  > Juste : on intègre terme à terme $\frac{1}{1+t^2} = \sum (-1)^n t^{2n}$ entre $0$ et $x$, et $\arctan 0 = 0$.
- [ ] $\displaystyle\sum_{n \geq 0} (-1)^n x^{2n}$
  > Faux : c'est le développement de la dérivée $\frac{1}{1+x^2}$, pas de $\arctan$.
- [ ] $\displaystyle\sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$
  > Faux : c'est le développement de $\sin x$. Les dénominateurs de $\arctan$ sont $2n+1$, sans factorielle.
- [ ] $\displaystyle\sum_{n \geq 1} (-1)^{n-1} \frac{x^{n}}{n}$
  > Faux : c'est $\ln(1+x)$. Contrôle rapide : $\arctan$ est impaire, son développement ne contient que des puissances impaires.
