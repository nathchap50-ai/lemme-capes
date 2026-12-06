---
id: borne-superieure-qcm-3
notions: [borne-superieure]
geste: appliquer
difficulte: 3
duree: 4
confusions: [sup-egal-max]
origine: lemme
relecture: a-relire
---

## Question
Soit $A = \left\{ (-1)^n + \frac{1}{n} \mid n \in \mathbb{N}^* \right\}$. Quelles affirmations sont vraies ?

## Choix
- [x] $\sup A = \frac{3}{2}$, et c'est un plus grand élément.
  > Pour $n$ pair, $1 + \frac{1}{n} \leq 1 + \frac{1}{2} = \frac{3}{2}$ ; pour $n$ impair, $-1 + \frac{1}{n} \leq 0$. La valeur $\frac{3}{2}$ est atteinte pour $n = 2$.
- [ ] $\sup A = 1$.
  > $1$ est la limite des termes de rang pair, mais ces termes sont tous strictement supérieurs à $1$ : $1$ ne majore pas $A$.
- [x] $\inf A = -1$.
  > Tous les éléments sont $> -1$, et pour $n$ impair, $-1 + \frac{1}{n}$ tend vers $-1$ : par la caractérisation séquentielle, $\inf A = -1$.
- [ ] $A$ admet un plus petit élément.
  > $-1$ n'est pas atteint, puisque $-1 + \frac{1}{n} > -1$ et $1 + \frac{1}{n} > -1$ pour tout $n$ : pas de minimum.
