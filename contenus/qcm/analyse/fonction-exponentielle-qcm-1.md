---
id: fonction-exponentielle-qcm-1
notions: [fonction-exponentielle]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [equation-differentielle-sans-condition-initiale]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction dérivable sur $\mathbb{R}$ telle que $f' = f$. Que peut-on affirmer ?

## Choix
- [ ] $f = \exp$.
  > Faux : sans condition initiale, $x \mapsto 2e^x$ et la fonction nulle conviennent aussi.
- [x] Il existe un réel $k$ tel que $f(x) = k e^x$ pour tout réel $x$.
  > Juste : $g(x) = f(x)e^{-x}$ vérifie $g'(x) = (f'(x) - f(x))e^{-x} = 0$ sur l'intervalle $\mathbb{R}$, donc $g$ est constante.
- [ ] $f$ est strictement positive.
  > Faux : $x \mapsto -e^x$ vérifie $f' = f$ et est strictement négative.
- [x] Si $f$ s'annule en un point, $f$ est la fonction nulle.
  > Juste : $f = k\exp$ et $\exp$ ne s'annule pas, donc $k = 0$.
