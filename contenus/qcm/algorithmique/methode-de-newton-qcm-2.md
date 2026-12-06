---
id: methode-de-newton-qcm-2
notions: [methode-de-newton]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $A > 0$, quelles écritures donnent la relation de récurrence de la méthode de Newton appliquée à $f(x) = x^2 - A$ ?

## Choix
- [x] $x_{n+1} = \frac{1}{2}\left(x_n + \frac{A}{x_n}\right)$.
  > C'est la méthode de Héron.
- [x] $x_{n+1} = x_n - \frac{x_n^2 - A}{2x_n}$.
  > C'est la formule de Newton avec $f'(x) = 2x$ ; elle se simplifie en la précédente.
- [ ] $x_{n+1} = x_n - \frac{x_n^2 - A}{2}$.
  > On a oublié le $x_n$ de $f'(x_n) = 2x_n$.
- [ ] $x_{n+1} = \frac{x_n + A}{2}$.
  > Cette suite converge vers $A$, pas vers $\sqrt{A}$.
