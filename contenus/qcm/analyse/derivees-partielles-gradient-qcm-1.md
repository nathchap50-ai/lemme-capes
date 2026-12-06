---
id: derivees-partielles-gradient-qcm-1
notions: [derivees-partielles-gradient]
geste: rappeler
difficulte: 2
duree: 2
profils: [capes-ext-bac3-2027]
confusions: [derivees-partielles-donc-continue]
origine: lemme
relecture: a-relire
---

## Question
Soit $U$ un ouvert de $\mathbb{R}^2$, $f : U \to \mathbb{R}$ et $a \in U$. Quelles implications sont vraies en général ?

## Choix
- [x] Si $f$ est de classe $C^1$ sur $U$, alors $f$ est différentiable en $a$.
  > Juste : c'est le théorème qui se démontre avec les accroissements finis appliqués aux fonctions partielles.
- [x] Si $f$ est différentiable en $a$, alors $f$ est continue en $a$.
  > Juste : $f(a+H) = f(a) + \langle \nabla f(a), H\rangle + o(\|H\|) \to f(a)$.
- [ ] Si $f$ admet des dérivées partielles en $a$, alors $f$ est continue en $a$.
  > Faux : $\frac{xy}{x^2+y^2}$ prolongée par $0$ a des dérivées partielles nulles en $(0,0)$ et n'y est pas continue.
- [ ] Si $f$ est continue en $a$ et admet des dérivées partielles en $a$, alors $f$ est différentiable en $a$.
  > Faux : $\frac{xy}{\sqrt{x^2+y^2}}$ prolongée par $0$ est continue, a des dérivées partielles nulles, mais $\frac{f(t,t)}{\|(t,t)\|} = \frac12$ ne tend pas vers $0$.
- [ ] Si $f$ est différentiable en tout point de $U$, alors $f$ est de classe $C^1$ sur $U$.
  > Faux : $(x^2+y^2)\sin\frac{1}{\sqrt{x^2+y^2}}$ prolongée par $0$ est différentiable partout, mais ses dérivées partielles ne sont pas continues en $(0,0)$.
