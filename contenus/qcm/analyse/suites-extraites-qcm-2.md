---
id: suites-extraites-qcm-2
notions: [suites-extraites]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Parmi les applications $\varphi : \mathbb{N} \to \mathbb{N}$ suivantes, lesquelles sont des extractrices ?

## Choix
- [x] $\varphi(n) = n^2$
  > Juste : à valeurs entières et strictement croissante sur $\mathbb{N}$, car $(n+1)^2 - n^2 = 2n + 1 > 0$.
- [ ] $\varphi(n) = \left\lfloor \frac{n}{2} \right\rfloor$
  > Faux : $\varphi(0) = \varphi(1) = 0$, l'application n'est pas strictement croissante. Elle répète chaque terme deux fois.
- [ ] $\varphi(n) = n + (-1)^n$
  > Faux : les valeurs sont $1, 0, 3, 2, 5, \dots$ ; $\varphi(1) = 0 < \varphi(0) = 1$. C'est une bijection de $\mathbb{N}$, mais pas une fonction croissante.
- [x] $\varphi(n) = 2^n$
  > Juste : $2^{n+1} - 2^n = 2^n > 0$.
