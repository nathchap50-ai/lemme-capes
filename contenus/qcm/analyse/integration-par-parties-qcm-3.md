---
id: integration-par-parties-qcm-3
notions: [integration-par-parties]
geste: appliquer
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour calculer $\displaystyle\int_1^{\mathrm{e}}t^2\ln t\,\mathrm{d}t$ par parties, quel choix aboutit directement ?

## Choix
- [x] Dériver $\ln t$ et intégrer $t^2$.
  > Juste : $\left[\frac{t^3}3\ln t\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac{t^2}3\,\mathrm{d}t=\frac{\mathrm{e}^3}3-\frac{\mathrm{e}^3-1}9=\frac{2\mathrm{e}^3+1}9$.
- [ ] Dériver $t^2$ et intégrer $\ln t$.
  > Faux : avec la primitive $t\ln t-t$ de $\ln$, il reste $\int 2t(t\ln t-t)\,\mathrm{d}t$, qui contient encore $t^2\ln t$. On peut conclure en résolvant une équation dont l'inconnue est l'intégrale cherchée, mais ce n'est pas direct.
- [ ] Aucun : il faut un changement de variable.
  > Faux : l'intégration par parties conclut en une étape avec le bon choix.
