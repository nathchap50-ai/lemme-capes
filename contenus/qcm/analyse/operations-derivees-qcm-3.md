---
id: operations-derivees-qcm-3
notions: [operations-derivees]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles fonctions sont dérivables en $0$ ?

## Choix
- [x] $x \mapsto \sqrt{x^4 + x^2 + 1}$
  > Oui : $x^4 + x^2 + 1 \geq 1 > 0$, et $\sqrt{\cdot}$ est dérivable sur $]0,+\infty[$ ; la composée est dérivable sur $\mathbb{R}$.
- [ ] $x \mapsto \sqrt{x^2}$
  > Non : $\sqrt{x^2} = |x|$, dont les dérivées à gauche et à droite en $0$ valent $-1$ et $1$.
- [x] $x \mapsto \sqrt{x^4}$
  > Oui : $\sqrt{x^4} = x^2$ est dérivable en $0$. Le théorème sur les composées ne s'applique pas (car $\sqrt{\cdot}$ n'est pas dérivable en $0$), mais il ne donne qu'une condition suffisante.
- [x] $x \mapsto x\,|x|$
  > Oui : le taux d'accroissement en $0$ vaut $|x|$, qui tend vers $0$. Un produit peut être dérivable même si un facteur ne l'est pas.
