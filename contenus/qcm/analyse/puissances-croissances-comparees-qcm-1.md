---
id: puissances-croissances-comparees-qcm-1
notions: [puissances-croissances-comparees]
geste: appliquer
difficulte: 1
duree: 2
confusions: [derivee-exposant-variable]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la dérivée de $f : x \mapsto 3^x$ sur $\mathbb{R}$ ?

## Choix
- [ ] $x \mapsto x\,3^{x-1}$
  > Faux : c'est la règle de $x^n$, valable pour un exposant constant. En $x = 0$, elle donnerait $f'(0) = 0$, alors que $f$ est strictement croissante.
- [x] $x \mapsto (\ln 3)\,3^x$
  > Juste : $3^x = e^{x\ln 3}$, et $(e^{kx})' = k e^{kx}$.
- [ ] $x \mapsto 3^x$
  > Faux : seule l'exponentielle de base $e$ est égale à sa dérivée.
- [ ] $x \mapsto \frac{3^x}{\ln 3}$
  > Faux : c'est une primitive de $x \mapsto 3^x$, pas sa dérivée.
