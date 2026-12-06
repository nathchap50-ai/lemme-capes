---
id: operations-derivees-qcm-1
notions: [operations-derivees]
geste: appliquer
difficulte: 1
duree: 2
confusions: [puissance-variable-derivee]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la dérivée de $f : x \mapsto 2^x$ sur $\mathbb{R}$ ?

## Choix
- [ ] $x \mapsto x\,2^{x-1}$
  > Faux : la règle $(x^n)' = n x^{n-1}$ concerne un exposant fixe. Ici l'exposant varie. Vérification : en $0$, cette expression vaut $0$, alors que $f$ est strictement croissante et $f'(0) = \ln 2 \neq 0$.
- [ ] $x \mapsto 2^x$
  > Faux : seule l'exponentielle de base $e$ est égale à sa dérivée.
- [x] $x \mapsto (\ln 2)\, 2^x$
  > Juste : $2^x = e^{x \ln 2}$, et $(e^{u})' = u' e^u$ avec $u(x) = x \ln 2$, $u'(x) = \ln 2$.
- [ ] $x \mapsto \dfrac{2^x}{\ln 2}$
  > Faux : c'est une primitive de $x \mapsto 2^x$, pas sa dérivée.
