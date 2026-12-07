---
id: fonctions-generalites-qcm-3
notions: [fonctions-generalites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions sont périodiques sur $\mathbb{R}$ ?

## Choix
- [x] $x \mapsto x - \lfloor x \rfloor$
  > Juste : $\lfloor x + 1 \rfloor = \lfloor x \rfloor + 1$, donc la fonction est $1$-périodique.
- [x] $x \mapsto \sin(2x) + \cos(3x)$
  > Juste : $2\pi$ est une période commune de $\sin(2x)$ (période $\pi$) et $\cos(3x)$ (période $\frac{2\pi}{3}$).
- [ ] $x \mapsto \cos x + \cos(\sqrt{2}\,x)$
  > Faux : une période $T$ vérifierait $f(T) = f(0) = 2$, donc $T \in 2\pi\mathbb{Z}$ et $\sqrt{2}\,T \in 2\pi\mathbb{Z}$, ce qui rendrait $\sqrt{2}$ rationnel.
- [ ] $x \mapsto x\sin x$
  > Faux : elle n'est pas bornée ($f\left(2k\pi + \frac{\pi}{2}\right) = 2k\pi + \frac{\pi}{2}$), alors qu'une fonction $T$-périodique prend sur $\mathbb{R}$ les mêmes valeurs que sur $[0, T]$, où $|x\sin x| \leq T$ : elle serait bornée.
