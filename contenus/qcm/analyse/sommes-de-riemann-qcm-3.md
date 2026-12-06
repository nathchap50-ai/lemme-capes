---
id: sommes-de-riemann-qcm-3
notions: [sommes-de-riemann]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f=\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$ (elle vaut $1$ en un rationnel, $0$ en un irrationnel). On a $\frac1n\sum_{k=1}^nf(k/n)=1$ pour tout $n\geq1$. Que peux-tu en conclure ?

## Choix
- [ ] $\int_0^1f=1$.
  > Faux : le théorème des sommes de Riemann suppose $f$ continue (ou continue par morceaux). Ici, en évaluant $f$ en des points irrationnels de chaque intervalle, on obtient des sommes nulles.
- [ ] $\int_0^1f=0$, car $f$ est nulle sauf sur un ensemble « petit ».
  > Faux dans le cadre du programme : $f$ n'est pas intégrable au sens des fonctions en escalier (ou de Riemann). La valeur $0$ est celle de l'intégrale de Lebesgue, hors programme.
- [x] Rien sur $\int_0^1f$ : le théorème ne s'applique pas, et $f$ n'est pas intégrable au sens du programme.
  > Juste : les fonctions en escalier qui minorent $f$ ont une intégrale au plus $0$, celles qui la majorent une intégrale au moins $1$.
