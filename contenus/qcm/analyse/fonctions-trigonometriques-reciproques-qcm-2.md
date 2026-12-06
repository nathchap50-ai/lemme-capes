---
id: fonctions-trigonometriques-reciproques-qcm-2
notions: [fonctions-trigonometriques-reciproques]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sur $\arcsin$ sont vraies ?

## Choix
- [ ] $\arcsin$ est dérivable sur $[-1, 1]$.
  > Faux : en $\pm 1$, la dérivée de $\sin$ au point correspondant ($\cos(\pm\frac{\pi}{2}) = 0$) s'annule, et le taux d'accroissement de $\arcsin$ tend vers $+\infty$ : tangente verticale.
- [x] $\arcsin$ est continue sur $[-1, 1]$.
  > Juste : réciproque d'une fonction continue strictement monotone sur un intervalle.
- [x] Pour $y \in \,]-1, 1[$, $\arcsin'(y) = \frac{1}{\sqrt{1 - y^2}}$.
  > Juste : $\arcsin'(y) = \frac{1}{\cos(\arcsin y)}$ et $\cos(\arcsin y) = \sqrt{1-y^2} > 0$.
- [ ] $\arcsin = \frac{1}{\sin}$ sur $[-1, 1]$.
  > Faux : $\arcsin$ est la bijection réciproque, pas l'inverse pour la multiplication ; $\arcsin 0 = 0$ alors que $\frac{1}{\sin 0}$ n'existe pas.
