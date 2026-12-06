---
id: courbes-polaires-qcm-2
notions: [courbes-polaires]
geste: appliquer
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $k$ un réel non nul et la spirale logarithmique d'équation polaire $\rho = \mathrm{e}^{k\theta}$, $\theta \in \mathbb{R}$. On note $V$ l'angle entre $\vec u(\theta)$ et la tangente au point $M(\theta)$. Quelles affirmations sont justes ?

## Choix
- [x] $\tan V = \dfrac1k$ pour tout $\theta$ : l'angle $V$ est constant.
  > Juste : $\rho' = k\mathrm{e}^{k\theta}$ ne s'annule pas et $\frac{\rho}{\rho'} = \frac1k$.
- [ ] $\tan V = k$ pour tout $\theta$.
  > Faux : c'est la formule inversée $\frac{\rho'}{\rho}$. Le vecteur tangent a pour coordonnées $(\rho', \rho)$ dans $(\vec u, \vec v)$, donc $\tan V = \frac{\rho}{\rho'}$.
- [x] La norme du vecteur vitesse est $\sqrt{1+k^2}\,\mathrm{e}^{k\theta}$.
  > Juste : $\rho^2 + \rho'^2 = (1+k^2)\mathrm{e}^{2k\theta}$.
- [ ] La courbe passe par l'origine.
  > Faux : $\rho(\theta) = \mathrm{e}^{k\theta} > 0$ pour tout $\theta$ ; la spirale s'approche de $O$ sans l'atteindre (quand $k\theta \to -\infty$).
