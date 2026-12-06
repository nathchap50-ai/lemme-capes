---
id: theoreme-fondamental-analyse-qcm-3
notions: [theoreme-fondamental-analyse]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [primitive-hors-intervalle-continuite]
origine: lemme
relecture: a-relire
---

## Question
Que penser du calcul $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{x^2}=\left[-\frac1x\right]_{-1}^1=-1-1=-2$ ?

## Choix
- [ ] Il est juste.
  > Faux : l'intégrande est positif, une intégrale entre $-1$ et $1$ ne peut pas être négative.
- [ ] Il est juste au signe près : l'intégrale vaut $2$.
  > Faux : le problème n'est pas un signe ; la formule elle-même ne s'applique pas.
- [x] Il est faux : $x\mapsto\frac1{x^2}$ n'est pas continue sur $[-1,1]$, la formule $G(b)-G(a)$ ne s'applique pas.
  > Juste : la fonction n'est pas définie en $0$. Comme intégrale généralisée, $\int_0^1\frac{\mathrm{d}x}{x^2}$ diverge, donc l'expression n'a pas de valeur finie.
