---
id: longueur-arc-qcm-1
notions: [longueur-arc]
geste: rappeler
difficulte: 1
duree: 2
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $\rho$ de classe $C^1$ sur $[\alpha,\beta]$. Quelle intégrale donne la longueur de l'arc d'équation polaire $\rho = \rho(\theta)$, $\theta \in [\alpha,\beta]$ ?

## Choix
- [x] $\displaystyle\int_\alpha^\beta \sqrt{\rho(\theta)^2 + \rho'(\theta)^2}\,d\theta$
  > Juste : le vecteur vitesse vaut $\rho'\vec u + \rho\vec v$, de norme $\sqrt{\rho^2+\rho'^2}$.
- [ ] $\displaystyle\int_\alpha^\beta \rho(\theta)\,d\theta$
  > Faux : cette formule oublie $\rho'$ ; elle ne convient que si $\rho$ est constante positive (arc de cercle de centre $O$).
- [ ] $\displaystyle\frac12\int_\alpha^\beta \rho(\theta)^2\,d\theta$
  > Faux : c'est l'aire balayée par le segment $[OM]$ (pour $\rho \geq 0$), pas une longueur.
- [ ] $\displaystyle\int_\alpha^\beta \sqrt{1 + \rho'(\theta)^2}\,d\theta$
  > Faux : c'est la formule de la longueur du graphe de $\rho$ en coordonnées cartésiennes, une autre courbe.
