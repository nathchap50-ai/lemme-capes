---
id: derivabilite-qcm-1
notions: [derivabilite]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [continue-donc-derivable]
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions sont dérivables en $0$ ?

## Choix
- [ ] $x \mapsto |x|$
  > Non : le taux d'accroissement $\frac{|x|}{x}$ vaut $1$ à droite et $-1$ à gauche. Continue en $0$ ne suffit pas.
- [x] $x \mapsto x|x|$
  > Oui : $\frac{x|x| - 0}{x} = |x| \to 0$. Le nombre dérivé est $0$.
- [ ] $x \mapsto \sqrt{|x|}$
  > Non : pour $x > 0$, $\frac{\sqrt{x}}{x} = \frac{1}{\sqrt x} \to +\infty$. La limite n'est pas finie.
- [x] $x \mapsto x^2 \sin \frac1x$, prolongée par $0$ en $0$
  > Oui : $\left|\frac{x^2 \sin(1/x)}{x}\right| \leq |x| \to 0$, donc le nombre dérivé en $0$ est $0$.
