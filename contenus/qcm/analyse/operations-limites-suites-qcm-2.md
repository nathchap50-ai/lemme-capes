---
id: operations-limites-suites-qcm-2
notions: [operations-limites-suites]
geste: appliquer
difficulte: 2
duree: 3
confusions: [forme-indeterminee-tranchee]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la limite de la suite de terme général $\left(1 + \dfrac1n\right)^n$, $n \geq 1$ ?

## Choix
- [ ] $1$, car $1 + \frac1n \to 1$ et $1^n = 1$.
  > L'exposant varie avec $n$ : c'est la forme indéterminée $1^\infty$, qu'on ne traite pas en remplaçant la base par sa limite.
- [x] $e$
  > $\left(1 + \frac1n\right)^n = \exp\!\left(n\ln\!\left(1 + \frac1n\right)\right)$ et $n\ln\!\left(1 + \frac1n\right) = \frac{\ln(1 + 1/n)}{1/n} \to 1$ (nombre dérivé de $\ln$ en $1$), puis on compose par $\exp$, continue en $1$.
- [ ] $+\infty$, car $1 + \frac1n > 1$ et une puissance d'un réel strictement supérieur à $1$ tend vers $+\infty$.
  > Ce résultat vaut pour une base **fixe** $q > 1$ ; ici la base dépend de $n$ et tend vers $1$.
- [ ] La suite n'a pas de limite.
  > Elle converge : le calcul par l'exponentielle le montre.
