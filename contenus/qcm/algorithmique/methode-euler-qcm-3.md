---
id: methode-euler-qcm-3
notions: [methode-euler]
geste: rappeler
difficulte: 2
duree: 3
confusions: [un-puissance-infini]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sur $\left(1 + \frac{1}{n}\right)^n$, pour $n \geq 1$, sont vraies ?

## Choix
- [x] C'est la valeur approchée de $e$ donnée par la méthode d'Euler pour $y' = y$, $y(0) = 1$, avec $n$ pas de longueur $\frac{1}{n}$.
  > Chaque pas multiplie $y$ par $1 + \frac{1}{n}$.
- [x] Elle est inférieure ou égale à $e$.
  > $1 + h \leq e^h$, donc $(1 + h)^n \leq e^{nh}$.
- [ ] Elle est égale à $e$ pour $n$ assez grand.
  > Elle est strictement inférieure à $e$ pour tout $n$ ; elle tend seulement vers $e$.
- [ ] Elle tend vers $1$, puisque $1 + \frac{1}{n}$ tend vers $1$.
  > Forme indéterminée « $1^\infty$ » : $n \ln\left(1 + \frac{1}{n}\right) \to 1$, donc la limite est $e$.
