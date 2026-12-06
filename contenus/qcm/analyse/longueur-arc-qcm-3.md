---
id: longueur-arc-qcm-3
notions: [longueur-arc]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ de classe $C^1$ sur $[0,1]$ avec $f(0) = 0$ et $f(1) = 1$, et $L$ la longueur de son graphe. Quelles affirmations sont justes ?

## Choix
- [x] $L \geq \sqrt2$.
  > Juste : la longueur d'un arc est au moins la distance entre ses extrémités $(0,0)$ et $(1,1)$.
- [x] $L = \sqrt2$ si et seulement si $f(x) = x$ pour tout $x \in [0,1]$.
  > Juste : par Cauchy-Schwarz, $1 + f' \leq \sqrt2\sqrt{1+f'^2}$, donc $2 = \int_0^1 (1+f') \leq \sqrt2\,L$, avec égalité si et seulement si $f' = 1$ en tout point (fonctions continues), c'est-à-dire $f(x) = x$.
- [ ] $L \leq 2$, car le graphe ne peut pas être plus long que le trajet $(0,0) \to (1,0) \to (1,1)$.
  > Faux : pour $f(x) = x + \frac{1}{10}\sin(20\pi x)$, $L \geq \int_0^1 |f'| \geq \int_0^1 \big(2\pi|\cos(20\pi x)| - 1\big)dx = 2\pi \cdot \frac2\pi - 1 = 3$.
- [ ] $L = \displaystyle\int_0^1 \sqrt{1 + f(x)^2}\,dx$.
  > Faux : la longueur fait intervenir $f'$, pas $f$.
