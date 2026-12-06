---
id: taylor-reste-integral-qcm-1
notions: [taylor-reste-integral]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ de classe $\mathcal{C}^{n+1}$ sur un intervalle $I$, et $a, x \in I$. Quel est le reste dans $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + R_n(x)$ ?

## Choix
- [x] $R_n(x) = \displaystyle\int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$.
  > Juste : c'est la formule de Taylor avec reste intégral.
- [ ] $R_n(x) = \displaystyle\int_a^x \frac{(t-a)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$.
  > Faux : le facteur est $(x-t)^n$. Contrôle avec $f(t) = t^3$, $a = 0$, $n = 1$ : le reste doit valoir $x^3$ ; $\int_0^x (x-t)\,6t\,\mathrm{d}t = x^3$, alors que $\int_0^x t \cdot 6t\,\mathrm{d}t = 2x^3$.
- [ ] $R_n(x) = \displaystyle\int_a^x \frac{(x-t)^{n+1}}{(n+1)!}f^{(n+1)}(t)\,\mathrm{d}t$.
  > Faux : l'exposant et la factorielle sont décalés. Pour $n = 0$, on doit retrouver $f(x) - f(a) = \int_a^x f'(t)\,\mathrm{d}t$, sans facteur $(x-t)$.
- [ ] $R_n(x) = o\bigl((x-a)^n\bigr)$, et rien de plus précis.
  > Faux : c'est ce que dit Taylor-Young. Avec l'hypothèse $\mathcal{C}^{n+1}$, on dispose d'une expression exacte du reste, valable pour tout $x \in I$.
