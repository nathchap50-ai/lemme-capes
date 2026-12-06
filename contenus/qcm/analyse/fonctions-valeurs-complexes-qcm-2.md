---
id: fonctions-valeurs-complexes-qcm-2
notions: [fonctions-valeurs-complexes]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f(t) = e^{(2+3i)t}$ pour $t \in \mathbb{R}$. Que vaut $f'(t)$ ?

## Choix
- [x] $(2+3i)\,e^{(2+3i)t}$
  > Juste : $(e^{\lambda t})' = \lambda e^{\lambda t}$ pour tout $\lambda \in \mathbb{C}$. Vérification : $f(t) = e^{2t}(\cos 3t + i\sin 3t)$, et la dérivée des parties réelle et imaginaire redonne ce résultat.
- [ ] $2\,e^{(2+3i)t}$
  > Faux : on a oublié la contribution de la partie imaginaire de l'exposant, qui fait tourner $f(t)$.
- [ ] $e^{(2+3i)t}$
  > Faux : ce n'est vrai que pour $\lambda = 1$.
- [ ] $(2+3i)\,t\,e^{(2+3i)t - 1}$
  > Faux : c'est une confusion avec la dérivée de $t \mapsto t^n$.
