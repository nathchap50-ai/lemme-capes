---
id: fonction-exponentielle-qcm-2
notions: [fonction-exponentielle]
geste: appliquer
difficulte: 1
duree: 2
confusions: [derivee-exposant-variable]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la dérivée de $f : x \mapsto e^{x^2}$ sur $\mathbb{R}$ ?

## Choix
- [ ] $x \mapsto x^2 e^{x^2 - 1}$
  > Faux : c'est la règle de dérivation de $x \mapsto x^n$ appliquée à tort ; ici l'exposant est variable.
- [ ] $x \mapsto e^{x^2}$
  > Faux : on a oublié la dérivée de la fonction intérieure $u(x) = x^2$.
- [x] $x \mapsto 2x\,e^{x^2}$
  > Juste : $(e^u)' = u' e^u$ avec $u(x) = x^2$.
- [ ] $x \mapsto e^{2x}$
  > Faux : on a dérivé l'exposant sans multiplier ; et $e^{2x} \neq 2x e^{x^2}$ (en $x = 1$ : $e^2 \neq 2e$).
