---
id: trigonometrie-par-les-complexes-qcm-1
notions: [trigonometrie-par-les-complexes]
geste: appliquer
difficulte: 2
duree: 4
confusions: [euler-sinus-sans-2i]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la linéarisation de $\sin^3 x$ ?

## Choix
- [x] $\frac{3\sin x - \sin 3x}{4}$.
  > $\left(\frac{e^{ix} - e^{-ix}}{2i}\right)^3 = \frac{e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}}{-8i} = \frac{2i\sin 3x - 6i\sin x}{-8i}$.
- [ ] $\frac{\sin 3x + 3\sin x}{4}$.
  > Le signe vient de $(2i)^3 = -8i$ : en oubliant le $i$ de la formule d'Euler, on se trompe de signe. Contrôle en $x = \frac{\pi}{2}$ : on obtiendrait $\frac{-1 + 3}{4} = \frac{1}{2}$ au lieu de $1$.
- [ ] $\frac{3\sin x - \sin 3x}{8}$.
  > Contrôle en $x = \frac{\pi}{2}$ : $\frac{3 + 1}{8} = \frac{1}{2} \neq 1$. Le dénominateur est $4$.
- [ ] $\sin(x^3)$.
  > $\sin^3 x$ est le cube de $\sin x$, pas le sinus de $x^3$.
