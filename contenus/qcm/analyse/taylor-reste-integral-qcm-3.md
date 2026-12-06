---
id: taylor-reste-integral-qcm-3
notions: [taylor-reste-integral]
geste: verifier-hypotheses
difficulte: 3
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{C}$, $f(t) = e^{it}$. Quelles affirmations sont vraies ?

## Choix
- [x] Pour tout réel $x$, $f(x) = 1 + \displaystyle\int_0^x f'(t)\,\mathrm{d}t$.
  > Juste : $f$ est de classe $\mathcal{C}^1$, la formule de Taylor avec reste intégral à l'ordre $0$ vaut pour les fonctions à valeurs complexes.
- [ ] Il existe $c \in \,]0, 2\pi[$ tel que $f(2\pi) - f(0) = 2\pi f'(c)$.
  > Faux : $f(2\pi) - f(0) = 0$ alors que $|2\pi f'(c)| = 2\pi$. L'égalité de Taylor-Lagrange (ou des accroissements finis) est fausse pour les fonctions complexes.
- [x] Pour tout réel $x$, $|f(x) - 1| \leq |x|$.
  > Juste : inégalité de Taylor-Lagrange à l'ordre $0$ avec $M = \sup|f'| = 1$ ; elle reste vraie pour les fonctions complexes.
- [ ] Pour tout réel $x$, $|f(x) - 1 - ix| \leq \dfrac{|x|^2}{6}$.
  > Faux : la majoration à l'ordre $1$ est $\frac{|x|^2}{2!}\sup|f''| = \frac{x^2}{2}$. Le facteur $\frac16$ correspondrait à l'ordre $2$, avec $|x|^3$. Pour $x = \pi$, $|f(\pi) - 1 - i\pi| = |{-2} - i\pi| \approx 3{,}72 > \frac{\pi^2}{6} \approx 1{,}64$.
