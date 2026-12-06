---
id: inegalites-integrales-valeur-moyenne-qcm-3
notions: [inegalites-integrales-valeur-moyenne]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Pour $n\in\mathbb{N}$, on pose $J_n=\displaystyle\int_0^1\frac{t^n}{1+t^2}\,\mathrm{d}t$. Que peux-tu affirmer ?

## Choix
- [ ] $(J_n)$ est croissante, car $n\mapsto t^n$ est croissante.
  > Faux : pour $t\in[0,1]$, $t^{n+1}\leq t^n$ ; la suite $(t^n)$ est décroissante pour $t$ fixé dans $[0,1]$.
- [x] $(J_n)$ est décroissante et $0\leq J_n\leq\frac1{n+1}$, donc $J_n\to0$.
  > Juste : $0\leq\frac{t^n}{1+t^2}\leq t^n$ sur $[0,1]$, et la croissance de l'intégrale (bornes dans l'ordre) donne l'encadrement.
- [ ] On ne peut rien dire sans calculer $J_n$.
  > Faux : un encadrement de l'intégrande suffit pour la monotonie et la limite.
- [ ] $(J_n)$ converge car l'intégrale $\int_0^{+\infty}\frac{t^n}{1+t^2}\,\mathrm{d}t$ converge.
  > Faux : c'est confondre une suite d'intégrales avec une intégrale généralisée ; d'ailleurs cette dernière diverge pour $n\geq1$.
