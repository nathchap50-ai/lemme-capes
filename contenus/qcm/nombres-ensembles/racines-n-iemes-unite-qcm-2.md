---
id: racines-n-iemes-unite-qcm-2
notions: [racines-n-iemes-unite]
geste: appliquer
difficulte: 2
duree: 4
confusions: [racine-n-ieme-sans-2kpi]
origine: lemme
relecture: a-relire
---

## Question
Quel est l'ensemble des solutions complexes de $z^3 = 8i$ ?

## Choix
- [x] $\left\{ \sqrt{3} + i,\ -\sqrt{3} + i,\ -2i \right\}$.
  > $8i = 8e^{i\pi/2}$, donc les solutions sont $2e^{i(\pi/2 + 2k\pi)/3}$ pour $k \in \{0, 1, 2\}$, soit $2e^{i\pi/6}$, $2e^{5i\pi/6}$ et $2e^{3i\pi/2}$.
- [ ] $\left\{ \sqrt{3} + i \right\}$.
  > C'est une solution, mais une équation $z^3 = a$ avec $a \neq 0$ en a trois.
- [ ] $\left\{ 2e^{i\pi/6},\ 2e^{i(\pi/6 + 2\pi)},\ 2e^{i(\pi/6 + 4\pi)} \right\}$.
  > Ces trois écritures désignent le même nombre. On ajoute $2k\pi$ à l'argument de $a$ **avant** de diviser par $3$ : on obtient $\frac{\pi}{6} + \frac{2k\pi}{3}$.
- [ ] $\left\{ \sqrt{3} + i,\ -\sqrt{3} + i,\ 2i \right\}$.
  > $(2i)^3 = 8i^3 = -8i$ : $2i$ n'est pas solution. La troisième solution est $-2i$.
