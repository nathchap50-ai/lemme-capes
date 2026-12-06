---
id: suites-recurrentes-lineaires-ordre-2-qcm-2
notions: [suites-recurrentes-lineaires-ordre-2]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la forme générale des suites **réelles** vérifiant $u_{n+2} = 2u_{n+1} - 2u_n$ pour tout $n$ ?

## Choix
- [x] $u_n = (\sqrt{2})^n\left(\lambda\cos\frac{n\pi}{4} + \mu\sin\frac{n\pi}{4}\right)$, $\lambda, \mu \in \mathbb{R}$
  > Juste : $r^2 - 2r + 2 = 0$ a pour racines $1 \pm i = \sqrt{2}\,e^{\pm i\pi/4}$.
- [ ] $u_n = \lambda\cos\frac{n\pi}{4} + \mu\sin\frac{n\pi}{4}$, $\lambda, \mu \in \mathbb{R}$
  > Faux : il manque le facteur $\rho^n = (\sqrt{2})^n$, le module des racines n'est pas $1$.
- [ ] $u_n = \lambda(1+i)^n + \mu(1-i)^n$, $\lambda, \mu \in \mathbb{R}$
  > Faux : pour $\lambda = 1$, $\mu = 0$, $u_1 = 1 + i$ n'est pas réel. Les suites réelles s'obtiennent avec $\mu = \overline{\lambda}$, $\lambda \in \mathbb{C}$.
- [ ] $u_n = (\sqrt{2})^n\left(\lambda\cos\frac{n\pi}{2} + \mu\sin\frac{n\pi}{2}\right)$, $\lambda, \mu \in \mathbb{R}$
  > Faux : un argument de $1 + i$ est $\frac{\pi}{4}$, pas $\frac{\pi}{2}$.
