---
id: dichotomie-qcm-3
notions: [dichotomie]
geste: appliquer
difficulte: 1
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
On exécute `dichotomie(f, 1, 2, 0.001)` avec $f(x) = x^2 - 2$. Quelles affirmations sont vraies pour le couple `(a, b)` renvoyé ?

```python
def dichotomie(f, a, b, epsilon):
    while b - a > epsilon:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return a, b
```

## Choix
- [x] $b - a \leq 0{,}001$.
  > C'est la négation de la condition de la boucle, vraie à la sortie.
- [x] $a \leq \sqrt{2} \leq b$.
  > À chaque étape, l'intervalle conservé contient un changement de signe de $f$, donc $\sqrt{2}$, seul zéro de $f$ sur $[1, 2]$.
- [ ] La boucle a fait 1 000 passages.
  > Elle en fait 10 : $2^{-10} \leq 10^{-3} < 2^{-9}$.
- [ ] $f(a) = 0$.
  > $a$ est une valeur approchée de $\sqrt{2}$, qui est irrationnel : $f(a) \neq 0$.
