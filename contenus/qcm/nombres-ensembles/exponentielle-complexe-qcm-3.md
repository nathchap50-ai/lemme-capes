---
id: exponentielle-complexe-qcm-3
notions: [exponentielle-complexe]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [egalite-exp-sans-modulo]
origine: lemme
relecture: a-relire
---

## Question
Soient $z$ et $z'$ deux nombres complexes. Quelles affirmations sont vraies ?

## Choix
- [ ] $|e^z| = 1$.
  > Faux en général : $|e^{x + iy}| = e^x$, par exemple $|e^1| = e$.
- [x] $|e^z| = e^{\mathrm{Re}(z)}$.
  > $e^{x + iy} = e^x e^{iy}$ avec $e^x > 0$ et $|e^{iy}| = 1$.
- [ ] Si $e^z = e^{z'}$, alors $z = z'$.
  > $e^{0} = e^{2i\pi} = 1$. On a seulement $z - z' \in 2i\pi\mathbb{Z}$.
- [x] $e^z \neq 0$.
  > Son module $e^{\mathrm{Re}(z)}$ est strictement positif.
