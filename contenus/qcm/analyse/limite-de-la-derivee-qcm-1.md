---
id: limite-de-la-derivee-qcm-1
notions: [limite-de-la-derivee]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable sur $\mathbb{R}^*$, avec $f'(x) \to 3$ quand $x \to 0$. Quelle hypothèse supplémentaire permet de conclure que $f$ est dérivable en $0$ avec $f'(0) = 3$ ?

## Choix
- [ ] Aucune : c'est le théorème de la limite de la dérivée.
  > Faux : sans continuité en $0$, c'est faux. $f(x) = 3x$ pour $x \leq 0$ et $3x + 1$ pour $x > 0$ a une dérivée égale à $3$ sur $\mathbb{R}^*$ et n'est pas continue en $0$.
- [x] $f$ est continue en $0$.
  > Juste : c'est l'hypothèse du théorème ; les accroissements finis s'appliquent alors sur chaque segment d'extrémités $0$ et $x$.
- [ ] $f$ admet une limite finie en $0$.
  > Faux : la limite pourrait être différente de $f(0)$ (même contre-exemple modifié : $f(0) = 5$, $f(x) = 3x$ ailleurs).
- [ ] $f'$ est bornée au voisinage de $0$.
  > Faux : c'est déjà le cas puisque $f'$ a une limite finie, et le premier contre-exemple le vérifie aussi.
