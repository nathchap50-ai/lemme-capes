---
id: longueur-arc-qcm-2
notions: [longueur-arc]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [longueur-sans-valeur-absolue]
origine: lemme
relecture: a-relire
---

## Question
On considère l'arc $\gamma(t) = (t - \sin t, 1 - \cos t)$ pour $t \in [0, 4\pi]$ (deux arches de cycloïde). Quelles affirmations sont justes ?

## Choix
- [x] $\|\gamma'(t)\| = 2\left|\sin\frac t2\right|$ pour tout $t$.
  > Juste : $(1-\cos t)^2 + \sin^2 t = 2 - 2\cos t = 4\sin^2\frac t2$, et $\sqrt{4\sin^2\frac t2} = 2|\sin\frac t2|$.
- [ ] La longueur vaut $\displaystyle\int_0^{4\pi} 2\sin\frac t2\,dt = 0$.
  > Faux : $\sin\frac t2 < 0$ sur $]2\pi, 4\pi[$ ; oublier la valeur absolue fait se compenser les deux arches.
- [x] La longueur vaut $16$.
  > Juste : chaque arche mesure $\int_0^{2\pi} 2\sin\frac t2\,dt = \left[-4\cos\frac t2\right]_0^{2\pi} = 8$.
- [ ] La longueur vaut $4\pi$, car l'arc relie $(0,0)$ à $(4\pi, 0)$.
  > Faux : $4\pi$ est la distance entre les extrémités ; c'est seulement un minorant de la longueur ($4\pi \approx 12{,}6 < 16$).
