---
id: fonctions-hyperboliques-qcm-3
notions: [fonctions-hyperboliques]
geste: appliquer
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la dérivée de $\operatorname{argsh}$ sur $\mathbb{R}$ ?

## Choix
- [ ] $y \mapsto \frac{1}{\sqrt{1 - y^2}}$
  > Faux : c'est la dérivée de $\arcsin$, définie seulement sur $]-1, 1[$.
- [x] $y \mapsto \frac{1}{\sqrt{1 + y^2}}$
  > Juste : $\operatorname{argsh}'(y) = \frac{1}{\operatorname{ch}(\operatorname{argsh} y)}$ et $\operatorname{ch} = \sqrt{1 + \operatorname{sh}^2}$.
- [ ] $y \mapsto \frac{1}{1 + y^2}$
  > Faux : c'est la dérivée de $\arctan$.
- [ ] $y \mapsto \frac{1}{\operatorname{ch} y}$
  > Faux : la formule de dérivée d'une réciproque demande $\operatorname{ch}$ évaluée en $\operatorname{argsh} y$, pas en $y$.
